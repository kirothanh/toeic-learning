"""Shared helpers for the daily content scripts (daily_writing.py, speaking.py).

Each kind of daily content lives in data/<dir>/json/YYYY-MM-DD.json (source of truth) and is built into
data/<dir>/YYYY-MM-DD.js plus data/<dir>/index.js, which the HTML pages load with <script> tags so the
site works both from file:// and from GitHub Pages.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MARK = re.compile(r"\[\[([^\[\]|]+)(?:\|([^\[\]]+))?\]\]")
WORD = re.compile(r"[A-Za-z0-9'’-]+")


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def strip_marks(text):
    return MARK.sub(lambda m: m.group(1), text)


def word_count(texts):
    return len(WORD.findall(" ".join(strip_marks(t) for t in texts)))


def marks(text):
    """[(shown_text, key)] for every [[...]] in text; key is lower-case."""
    return [(m.group(1), (m.group(2) or m.group(1)).strip().lower()) for m in MARK.finditer(text)]


def sentences(text):
    return re.split(r'(?:(?<=[.!?])|(?<=[.!?]["”]))\s+(?=["“A-Z])', text)


def example_for(key, texts):
    """The first sentence (marks removed) that contains a mark for `key`."""
    for t in texts:
        for s in sentences(t):
            if any(k == key for _, k in marks(s)):
                out = strip_marks(s).strip()
                if out.count('"') % 2:
                    out = out.replace('"', "")
                return out
    return ""


def phrase_parts(phrase):
    """'Not only ... but also' -> ['not only', 'but also']; trailing punctuation removed."""
    parts = re.split(r"\s*(?:\.\.\.|…)\s*", phrase.lower())
    return [re.sub(r"^[\s,.;:!?]+|[\s,.;:!?]+$", "", p) for p in parts if p.strip(" ,.;:!?")]


def contains_phrase(text, phrase):
    """True if all parts of phrase appear in text, in order (word boundaries, case-insensitive)."""
    t = " " + re.sub(r"\s+", " ", text.lower()) + " "
    pos = 0
    for part in phrase_parts(phrase):
        m = re.compile(r"(?<![a-z])" + re.escape(part) + r"(?![a-z])").search(t, pos)
        if not m:
            return False
        pos = m.end()
    return True


class Kind:
    """Describe one kind of daily content; subclasses implement validate() and summary()."""
    dir = ""          # folder under data/
    js_index = ""     # global name for the index, e.g. DWRITING_INDEX
    list_key = ""     # top-level list in a day file, e.g. "pieces"
    count = 0         # items per day

    @property
    def json_dir(self):
        return ROOT / "data" / self.dir / "json"

    @property
    def out_dir(self):
        return ROOT / "data" / self.dir

    def day_files(self):
        return sorted(self.json_dir.glob("*.json"))

    def days_before(self, date):
        return [load(p) for p in self.day_files() if p.stem < date]

    # --- to implement ---
    def validate(self, data):  # -> (errors, warnings)
        raise NotImplementedError

    def summary(self, item):   # -> dict for the index
        raise NotImplementedError

    def prepare(self, data):   # fill derived fields before writing the .js
        return data

    def context(self):
        raise NotImplementedError

    def index_extra(self, data):  # extra fields for a day's index entry
        return {}

    # --- shared ---
    def check_header(self, data, path_name, E):
        date = data.get("date", "")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
            E("date must be YYYY-MM-DD")
        if path_name and path_name != date:
            E(f"file name {path_name}.json does not match date {date}")
        items = data.get(self.list_key)
        if not isinstance(items, list) or len(items) != self.count:
            E(f"there must be exactly {self.count} {self.list_key}")
            return date, None
        for i, it in enumerate(items, 1):
            if it.get("id") != f"{date}-{i}":
                E(f"{self.list_key} {i}: id must be '{date}-{i}'")
        return date, items

    def check_mcq(self, mcq, n, P, E, W, blank=False):
        if not isinstance(mcq, list) or len(mcq) != n:
            E(f"{P}: needs exactly {n} multiple-choice questions")
            return
        answers = []
        for j, q in enumerate(mcq, 1):
            o = q.get("o")
            if not str(q.get("q", "")).strip() or not str(q.get("e", "")).strip():
                E(f"{P} mcq {j}: needs q and e")
            if blank and str(q.get("q", "")).count("____") != 1:
                E(f"{P} mcq {j}: q must contain exactly one ____")
            if not isinstance(o, list) or len(o) != 4 or len({str(x).strip().lower() for x in o}) != 4:
                E(f"{P} mcq {j}: needs 4 different options")
            if q.get("a") not in (0, 1, 2, 3):
                E(f"{P} mcq {j}: a must be 0-3")
            answers.append(q.get("a"))
        if n > 2 and len(set(answers)) == 1:
            W(f"{P}: all mcq answers are the same letter")

    def validate_file(self, path):
        path = Path(path)
        data = load(path)
        errors, warnings = [], []
        self.check_header(data, path.stem, errors.append)
        if not errors:
            e2, w2 = self.validate(data)
            errors += e2
            warnings += w2
        return errors, warnings

    def build(self):
        index, bad = [], 0
        for p in self.day_files():
            errors, _ = self.validate_file(p)
            if errors:
                bad += 1
                print(f"skip {p.name}: {len(errors)} error(s) - run validate for details")
                continue
            data = self.prepare(load(p))
            js = ("window.DAILY_DATA=window.DAILY_DATA||{};"
                  "(window.DAILY_DATA[%s]=window.DAILY_DATA[%s]||{})[%s]=%s;\n") % (
                json.dumps(self.dir), json.dumps(self.dir), json.dumps(data["date"]),
                json.dumps(data, ensure_ascii=False, separators=(",", ":")))
            (self.out_dir / f"{data['date']}.js").write_text(js, encoding="utf-8")
            entry = {"date": data["date"], self.list_key: [self.summary(it) for it in data[self.list_key]]}
            entry.update(self.index_extra(data))
            index.append(entry)
        index.sort(key=lambda d: d["date"], reverse=True)
        (self.out_dir / "index.js").write_text(
            "window.%s=%s;\n" % (self.js_index, json.dumps(index, ensure_ascii=False, indent=1)), encoding="utf-8")
        print(f"built {len(index)} day(s), skipped {bad}")
        return 1 if bad else 0

    def main(self, doc):
        args = sys.argv[1:]
        if args[:1] == ["validate"] and len(args) == 2:
            errors, warnings = self.validate_file(args[1])
            for w in warnings:
                print("WARN ", w)
            for e in errors:
                print("ERROR", e)
            print("OK" if not errors else f"{len(errors)} error(s)")
            sys.exit(0 if not errors else 1)
        if args == ["build"]:
            sys.exit(self.build())
        if args == ["context"]:
            self.context()
            sys.exit(0)
        print(doc)
        sys.exit(2)
