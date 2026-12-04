#!/usr/bin/env python3
"""Daily reading stories: validate, build and inspect.

Source of truth:  data/stories/json/YYYY-MM-DD.json   (one file per day, 5 stories)
Generated files:  data/stories/YYYY-MM-DD.js           (loaded by stories.html)
                  data/stories/index.js                (list of days + story metadata)

Usage:
  python3 scripts/stories.py context            # recent fields + every word already taught
  python3 scripts/stories.py validate FILE.json # check one day file (exit 1 on error)
  python3 scripts/stories.py build              # validate all days, regenerate the .js files
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JSON_DIR = ROOT / "data" / "stories" / "json"
OUT_DIR = ROOT / "data" / "stories"

FIELDS = {
    "Science": "Khoa học", "Technology": "Công nghệ", "History": "Lịch sử",
    "Psychology": "Tâm lý học", "Health": "Sức khỏe", "Environment": "Môi trường",
    "Economics": "Kinh tế", "Culture & Arts": "Văn hóa – Nghệ thuật",
    "Travel & Geography": "Du lịch – Địa lý", "Sports": "Thể thao", "Education": "Giáo dục",
    "Space": "Vũ trụ", "Food": "Ẩm thực", "Biography": "Tiểu sử", "Society": "Xã hội",
}
GENRES = {"Short story", "News article", "Explainer", "Opinion", "Biography"}
LEVELS = {"B1", "B2", "C1", "C2"}
POS = {"noun", "verb", "adjective", "adverb", "phrasal verb", "idiom", "phrase", "preposition", "conjunction"}
MARK = re.compile(r"\[\[([^\[\]|]+)(?:\|([^\[\]]+))?\]\]")


def day_files():
    return sorted(JSON_DIR.glob("*.json"))


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def words_before(date):
    """Every vocab word taught on days before `date` (lower-case)."""
    used = set()
    for p in day_files():
        if p.stem >= date:
            continue
        for s in load(p).get("stories", []):
            for v in s.get("vocab", []):
                used.add(v.get("word", "").strip().lower())
    return used


def plain_text(paragraphs):
    return " ".join(MARK.sub(lambda m: m.group(1), p) for p in paragraphs)


def validate(data, path_name="", check_reuse=True):
    errors, warnings = [], []
    E = errors.append
    W = warnings.append
    date = data.get("date", "")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        E("date must be YYYY-MM-DD")
    if path_name and path_name != date:
        E(f"file name {path_name}.json does not match date {date}")
    stories = data.get("stories")
    if not isinstance(stories, list) or len(stories) != 5:
        E("there must be exactly 5 stories")
        return errors, warnings
    used = words_before(date) if check_reuse else set()
    today_words = set()
    fields = [s.get("field") for s in stories]
    if len(set(fields)) != len(fields):
        E("each story of the day needs a different field")
    levels = [s.get("level") for s in stories]
    if levels.count("C1") + levels.count("C2") < 1:
        W("no C1 'challenge' story today")

    for i, s in enumerate(stories, 1):
        P = f"story {i}"
        if s.get("id") != f"{date}-{i}":
            E(f"{P}: id must be '{date}-{i}'")
        for k in ("title", "summaryVi"):
            if not str(s.get(k, "")).strip():
                E(f"{P}: missing {k}")
        if s.get("field") not in FIELDS:
            E(f"{P}: field must be one of {sorted(FIELDS)}")
        if s.get("genre") not in GENRES:
            E(f"{P}: genre must be one of {sorted(GENRES)}")
        if s.get("level") not in LEVELS:
            E(f"{P}: level must be one of {sorted(LEVELS)}")

        paras = s.get("paragraphs")
        if not isinstance(paras, list) or not paras or not all(isinstance(p, str) and p.strip() for p in paras):
            E(f"{P}: paragraphs must be a non-empty list of strings")
            continue
        n_words = len(re.findall(r"[A-Za-z0-9'’-]+", plain_text(paras)))
        if not 330 <= n_words <= 620:
            E(f"{P}: {n_words} words (expected 350–550)")

        vocab = s.get("vocab")
        if not isinstance(vocab, list) or not 8 <= len(vocab) <= 12:
            E(f"{P}: vocab must have 8–12 entries")
            continue
        lemmas = {}
        for j, v in enumerate(vocab, 1):
            VP = f"{P} vocab {j}"
            for k in ("word", "ipa", "pos", "cefr", "def", "vi", "example"):
                if not str(v.get(k, "")).strip():
                    E(f"{VP}: missing {k}")
            w = str(v.get("word", "")).strip().lower()
            if w in lemmas:
                E(f"{VP}: duplicate word '{w}'")
            lemmas[w] = v
            if v.get("pos") not in POS:
                E(f"{VP} ({w}): pos must be one of {sorted(POS)}")
            if v.get("cefr") not in LEVELS:
                E(f"{VP} ({w}): cefr must be one of {sorted(LEVELS)}")
            syn = v.get("synonyms", [])
            if not isinstance(syn, list) or len(syn) > 4 or not all(isinstance(x, str) for x in syn):
                E(f"{VP} ({w}): synonyms must be a list of at most 4 strings")
            if not str(v.get("ipa", "")).startswith("/"):
                E(f"{VP} ({w}): ipa should look like /.../")
            if w in used:
                E(f"{VP}: '{w}' was already taught on an earlier day")
            if w in today_words:
                E(f"{VP}: '{w}' appears in two stories today")
            today_words.add(w)

        marked = set()
        for p in paras:
            for m in MARK.finditer(p):
                lemma = (m.group(2) or m.group(1)).strip().lower()
                marked.add(lemma)
                if lemma not in lemmas:
                    E(f"{P}: marked word [[{m.group(0)[2:-2]}]] has no vocab entry '{lemma}'")
        for w in lemmas:
            if w not in marked:
                E(f"{P}: vocab word '{w}' is never marked with [[...]] in the text")

        mcq = s.get("mcq")
        if not isinstance(mcq, list) or len(mcq) != 4:
            E(f"{P}: mcq must have exactly 4 questions")
        else:
            answers = []
            for j, q in enumerate(mcq, 1):
                o = q.get("o")
                if not str(q.get("q", "")).strip() or not str(q.get("e", "")).strip():
                    E(f"{P} mcq {j}: needs q and e")
                if not isinstance(o, list) or len(o) != 4 or len({str(x).strip().lower() for x in o}) != 4:
                    E(f"{P} mcq {j}: needs 4 different options")
                if q.get("a") not in (0, 1, 2, 3):
                    E(f"{P} mcq {j}: a must be 0–3")
                answers.append(q.get("a"))
            if len(set(answers)) == 1:
                W(f"{P}: all mcq answers are the same letter")

        fill = s.get("fill")
        if not isinstance(fill, list) or len(fill) != 4:
            E(f"{P}: fill must have exactly 4 items")
        else:
            for j, q in enumerate(fill, 1):
                FP = f"{P} fill {j}"
                if str(q.get("s", "")).count("____") != 1:
                    E(f"{FP}: s must contain exactly one ____ blank")
                if str(q.get("word", "")).strip().lower() not in lemmas:
                    E(f"{FP}: word must be one of this story's vocab words")
                a = q.get("a")
                if not isinstance(a, list) or not a or not all(isinstance(x, str) and x.strip() for x in a):
                    E(f"{FP}: a must be a non-empty list of accepted answers")
                if not str(q.get("e", "")).strip():
                    E(f"{FP}: missing e (explanation)")
    return errors, warnings


def cmd_validate(path):
    path = Path(path)
    data = load(path)
    errors, warnings = validate(data, path.stem)
    for w in warnings:
        print("WARN ", w)
    for e in errors:
        print("ERROR", e)
    print("OK" if not errors else f"{len(errors)} error(s)")
    return 0 if not errors else 1


def cmd_build():
    index, bad = [], 0
    for p in day_files():
        data = load(p)
        errors, _ = validate(data, p.stem)
        if errors:
            bad += 1
            print(f"skip {p.name}: {len(errors)} error(s) — run validate for details")
            continue
        js = "window.STORY_DATA=window.STORY_DATA||{};\nwindow.STORY_DATA[%s]=%s;\n" % (
            json.dumps(data["date"]), json.dumps(data, ensure_ascii=False, separators=(",", ":")))
        (OUT_DIR / f"{data['date']}.js").write_text(js, encoding="utf-8")
        index.append({
            "date": data["date"],
            "stories": [{
                "id": s["id"], "title": s["title"], "field": s["field"], "fieldVi": FIELDS[s["field"]],
                "genre": s["genre"], "level": s["level"], "summaryVi": s["summaryVi"],
                "words": len(re.findall(r"[A-Za-z0-9'’-]+", plain_text(s["paragraphs"]))),
                "vocab": len(s["vocab"]),
            } for s in data["stories"]],
        })
    index.sort(key=lambda d: d["date"], reverse=True)
    (OUT_DIR / "index.js").write_text(
        "window.STORY_INDEX=%s;\n" % json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"built {len(index)} day(s), skipped {bad}")
    return 1 if bad else 0


def cmd_context():
    files = day_files()
    recent = files[-7:]
    print("Recent days and fields (avoid repeating these fields today if possible):")
    for p in recent:
        d = load(p)
        print(" ", d["date"], "|", ", ".join(f"{s['field']} ({s['genre']})" for s in d["stories"]))
    used = sorted(words_before("9999-99-99"))
    print(f"\nWords already taught ({len(used)}) — do NOT reuse any of them:")
    print(", ".join(used) if used else "(none yet)")
    print("\nAllowed fields:", ", ".join(FIELDS))
    print("Allowed genres:", ", ".join(sorted(GENRES)))
    return 0


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["validate"] and len(args) == 2:
        sys.exit(cmd_validate(args[1]))
    if args == ["build"]:
        sys.exit(cmd_build())
    if args == ["context"]:
        sys.exit(cmd_context())
    print(__doc__)
    sys.exit(2)
