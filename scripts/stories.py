#!/usr/bin/env python3
"""Daily reading stories: validate, build and inspect.

Source of truth:  data/stories/json/YYYY-MM-DD.json   (one file per set: 1 story from 2026-12-14; 3 from 2026-12-06; 5 before)
Generated files:  data/stories/YYYY-MM-DD.js           (loaded by stories.html)
                  data/stories/index.js                (list of days + story metadata)

Usage:
  python3 scripts/stories.py context            # recent fields + every word already taught
  python3 scripts/stories.py validate FILE.json # check one day file (exit 1 on error)
  python3 scripts/stories.py build              # validate all days, regenerate the .js files
  python3 scripts/stories.py candidates FILE.json # list non-basic, non-bold words per story (for "extra")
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
THREE_FROM = "2026-12-06"
ONE_FROM = "2026-12-14"   # learner asked for a single story per set (Mon/Wed/Fri)
POS = {"noun", "verb", "adjective", "adverb", "phrasal verb", "idiom", "phrase", "preposition", "conjunction"}
MARK = re.compile(r"\[\[([^\[\]|]+)(?:\|([^\[\]]+))?\]\]")

BASIC = set("""a able about above across actually add added after again against age ago agree air all almost alone along already also although always am among an and another answer any anyone anything anywhere are area arm around as ask asked asking at away back bad bag ball bank bar be became because become bed been before began begin beginning behind being believe below best better between big bit black blue body book born both bought box boy bread break bring brought brown build building built bus busy but buy by call called came can car care carry case cat cent center centre change changed cheap child children choose city class clean clear close closed clothes cold colour come comes coming common company cook cool cost could country couple course cup cut dad dark daughter day days dead dear decide decided deep did different difficult dinner do doctor does dog doing done door down draw dream dress drink drive dry during each early earth easy eat eating egg eight else end enjoy enough even evening ever every everyone everything example eye eyes face fact family famous far fast father feel feeling feet fell felt few field fight fill film find fine finish finished fire first fish five floor fly follow food foot for form found four free friend friends from front full fun funny game garden gave get gets getting girl give given glass go goes going gone good got great green grew ground group grow had hair half hand hands happen happened happy hard has hat have having he head hear heard heart hello help her here hers herself hi high hill him himself his hold home hope horse hot hotel hour hours house how however huge hundred i idea if im important in inside interesting into is it its itself job join just keep kept kind king kitchen knew know known lady land language large last late later laugh learn learned learnt least leave left leg less lesson let letter lie life light like line list listen little live lived lives living long look lot lots love low lunch made make makes making man many market matter may me mean meet meeting men met middle might million mind minute minutes miss money month months more morning most mother mountain move moved mr mrs ms much mum music must my myself name near need needed never new news next nice night nine no nobody noise nor north not nothing now number of off office often oh ok okay old on once one only onto open or order other others our ours ourselves out outside over own page paper parent parents park part party pass past pay pen people per percent perhaps person phone photo picture piece place plan play played please point poor possible probably problem put question quick quickly quite radio rain ran rather read ready really reason red remember rest result rich ride right river road room round run running sad safe said same sat saw say says school sea second see seem seemed seen seven several she shop short should shoulder show side sign simple since sing sister sit six sky sleep slow slowly small smile snow so sold some something sometimes son song soon sorry sound south speak special spend spent sport spring stand star start started station stay step still stop stopped story street strong student study such sun sure swim table take taken talk talked tall tea teach teacher team tell ten test text than thank thanks that the their theirs them themselves then there these they thing things think this those though thought thousand three through time times to today together too took town tree tried trip true try trying turn turned two type under understand until up upon us use used usually very village visit wait walk walked wall want warm was wash watch water way we wear weather week weekend weeks well went were west what when where whether which while white who whole whom whose why wife will win window winter with within without woman women won word words work worked working world would write writing wrong year years yes yet you young your yours yourself yourselves zero""".split())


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
    # 5 stories before 2026-12-06, then 3 (2 B2 + 1 C1), then 1 per set from 2026-12-14
    want = 5 if date < THREE_FROM else 3 if date < ONE_FROM else 1
    if not isinstance(stories, list) or len(stories) != want:
        E(f"there must be exactly {want} stories")
        return errors, warnings
    used = words_before(date) if check_reuse else set()
    today_words = set()
    fields = [s.get("field") for s in stories]
    if len(set(fields)) != len(fields):
        E("each story of the day needs a different field")
    levels = [s.get("level") for s in stories]
    if want == 1:
        import datetime
        friday = re.fullmatch(r"\d{4}-\d{2}-\d{2}", date) and datetime.date.fromisoformat(date).weekday() == 4
        if friday and levels[0] not in ("C1", "C2"):
            E("Friday's story is the C1 challenge story: level must be C1")
        if not friday and levels[0] != "B2":
            E("Monday/Wednesday story must be B2 (C1 only on Friday)")
        prev = [load(p) for p in day_files() if p.stem < date][-1:]
        if prev and fields[0] in {s.get("field") for s in prev[0]["stories"]}:
            E(f"field {fields[0]} was used in the previous set ({prev[0]['date']}); pick another")
    elif want == 3:
        if levels[:2] != ["B2", "B2"] or levels[2] not in ("C1", "C2"):
            E("levels must be: stories 1-2 at B2, story 3 at C1")
    elif levels.count("C1") + levels.count("C2") < 1:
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

        validate_extra(s, P, paras, lemmas, E, W)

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


def bold_forms(s):
    """Lower-case surface forms and lemmas of the bold vocab words of a story."""
    out = set()
    for p in s.get("paragraphs", []):
        for m in MARK.finditer(p):
            out.add(m.group(1).strip().lower())
            out.add((m.group(2) or m.group(1)).strip().lower())
    return out


def has_form(text_lower, form):
    return re.search(r"(?<![a-z'’-])" + re.escape(form) + r"(?![a-z'’-])", text_lower) is not None


def validate_extra(s, P, paras, lemmas, E, W):
    """The extra glossary: every non-bold word of level B1+ in the story, for tap-to-look-up."""
    extra = s.get("extra")
    if not isinstance(extra, list) or not 15 <= len(extra) <= 100:
        E(f"{P}: extra must be a list of 15-100 entries (all B1+ words that are not bold)")
        return
    text = re.sub(r"['’]s\b", "", plain_text(paras).lower())   # possessive: stranger's -> stranger
    bold = bold_forms(s)
    seen = {}
    for j, x in enumerate(extra, 1):
        XP = f"{P} extra {j}"
        for k in ("word", "ipa", "pos", "cefr", "def", "vi"):
            if not str(x.get(k, "")).strip():
                E(f"{XP}: missing {k}")
        w = str(x.get("word", "")).lower()
        if x.get("pos") not in POS:
            E(f"{XP} ({w}): pos must be one of {sorted(POS)}")
        if x.get("cefr") not in LEVELS:
            E(f"{XP} ({w}): cefr must be one of {sorted(LEVELS)}")
        if not str(x.get("ipa", "")).startswith("/"):
            E(f"{XP} ({w}): ipa should look like /.../")
        syn = x.get("synonyms", [])
        if not isinstance(syn, list) or len(syn) > 4 or not all(isinstance(y, str) for y in syn):
            E(f"{XP} ({w}): synonyms must be a list of at most 4 strings")
        forms = x.get("forms")
        if not isinstance(forms, list) or not forms or not all(isinstance(f, str) and f.strip() for f in forms):
            E(f"{XP} ({w}): forms must list the exact word forms used in the text")
            continue
        for f in forms:
            fl = f.strip().lower()
            if fl != f or not re.fullmatch(r"[a-z][a-z'’-]*", fl):
                E(f"{XP} ({w}): form '{f}' must be one lower-case word (letters, - or ' only)")
            if not has_form(text, fl):
                E(f"{XP} ({w}): form '{f}' does not appear in the story")
            if fl in bold or w in lemmas:
                E(f"{XP} ({w}): '{f}' is already a bold vocab word")
            if fl in seen:
                E(f"{XP} ({w}): form '{f}' is also listed under '{seen[fl]}'")
            seen[fl] = w


def candidates(s):
    """Words of a story not in BASIC and not bold, with counts (helps write the extra glossary)."""
    bold = bold_forms(s)
    c = {}
    for t in re.findall(r"[a-z][a-z'’-]*", plain_text(s["paragraphs"]).lower()):
        t = t.strip("'’-")
        if len(t) < 3 or t in BASIC or t in bold or t.endswith(("'s", "’s")) and t[:-2] in BASIC:
            continue
        c[t] = c.get(t, 0) + 1
    return c


def cmd_candidates(path):
    data = load(path)
    for i, s in enumerate(data["stories"], 1):
        c = candidates(s)
        covered = {f for x in s.get("extra", []) for f in x.get("forms", [])}
        todo = sorted(t for t in c if t not in covered)
        print(f"story {i} ({s['title']}): {len(c)} candidate words, {len(todo)} not yet in extra")
        print("  " + ", ".join(todo))
    return 0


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
    if args[:1] == ["candidates"] and len(args) == 2:
        sys.exit(cmd_candidates(args[1]))
    if args == ["context"]:
        sys.exit(cmd_context())
    print(__doc__)
    sys.exit(2)
