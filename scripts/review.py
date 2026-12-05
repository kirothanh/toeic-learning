#!/usr/bin/env python3
"""Daily review page (tab "🔁 Ôn từ", review.html): a story with the learner's hard words and/or a 7-question
drill on the Part 5/6 question types they got wrong.

Input:            data/review/queue.json   (synced from the learner's browser:
                    words    - words rated Quên/Khó or added to SRS from a reading
                    mistakes - wrong Part 5/6 answers in Luyện đề and in earlier drills
                    stats    - right/total per question type, one entry per device)
Source of truth:  data/review/json/YYYY-MM-DD.json
Generated files:  data/review/YYYY-MM-DD.js and data/review/index.js

Usage:
  python3 scripts/review.py context            # today's words, new mistakes, weak types, what to write
  python3 scripts/review.py start              # create today's file with the drill base filled in
  python3 scripts/review.py validate FILE.json # check a day file (against today's queue)
  python3 scripts/review.py build              # validate all days, regenerate the .js files
"""
import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone, timedelta

from dailylib import Kind, load, marks, word_count, ROOT
from practice import TOPICS

QUEUE = ROOT / "data" / "review" / "queue.json"
MAX_WORDS = 25
MIN_WORDS = 5
DRILL_N = 7
GENRES = {"Short story", "News article", "Explainer", "Opinion", "Diary", "Letter"}
VN = timezone(timedelta(hours=7))
LETTER_REF = re.compile(r"\(([ABCD])\)|\b(?:đáp án|phương án|câu|option)\s+[ABCD]\b", re.I)


def vn_date(ms):
    return datetime.fromtimestamp(ms / 1000, VN).strftime("%Y-%m-%d")


def day_start_ms(date):
    return int(datetime.strptime(date, "%Y-%m-%d").replace(tzinfo=VN).timestamp() * 1000)


def today_vn():
    now = datetime.now(VN)
    if now.hour >= 22:      # the nightly run may fire a little before midnight
        now += timedelta(days=1)
    return now.strftime("%Y-%m-%d")


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", str(s).lower()).strip()


class Review(Kind):
    dir = "review"
    js_index = "REVIEW_INDEX"
    list_key = "stories"
    count = 1
    check_queue = False   # only `validate` compares a day with the current queue

    # ---------- queue ----------
    def queue(self):
        return load(QUEUE) if QUEUE.exists() else {}

    def selection(self, date):
        """Words for DATE: most-forgotten first, then most recent. Words only added from a reading (never rated
        Quên/Khó) are used once: skipped if an earlier review story already used them."""
        used = {}
        for d in self.days_before(date):
            for s in d.get("stories", []):
                for w in s.get("words", []):
                    used.setdefault(w["key"], d["date"])
        out = []
        for key, e in self.queue().get("words", {}).items():
            fresh = not e.get("lapses") and not e.get("hard")
            if fresh and key in used and used[key] >= vn_date(e.get("added", 0)):
                continue
            out.append(dict(e, key=key))
        out.sort(key=lambda e: (-(2 * e.get("lapses", 0) + e.get("hard", 0)), -e.get("t", 0)))
        return out[:MAX_WORDS]

    def new_mistakes(self, date):
        """Wrong Part 5/6 answers made after the previous drill was written and before DATE started."""
        prev = max([d["drill"]["cutoff"] for d in self.days_before(date) if d.get("drill")] or [0])
        end = day_start_ms(date)
        out = [dict(m, key=k) for k, m in self.queue().get("mistakes", {}).items()
               if prev < m.get("t", 0) < end and m.get("topic") in TOPICS]
        out.sort(key=lambda m: m["t"])
        return out

    def stats(self):
        total = {}
        for dev in self.queue().get("stats", {}).values():
            for t, s in dev.items():
                x = total.setdefault(t, {"c": 0, "t": 0})
                x["c"] += s.get("c", 0)
                x["t"] += s.get("t", 0)
        return total

    def plan(self, mistakes):
        """Suggested topics for the 7 questions: every mistaken topic gets one, the rest by mistake count,
        ties broken by the learner's overall error rate."""
        cnt = Counter(m["topic"] for m in mistakes)
        st = self.stats()
        err = {t: 1 - s["c"] / s["t"] for t, s in st.items() if s["t"]}
        order = sorted(cnt, key=lambda t: (-cnt[t], -err.get(t, 0)))[:DRILL_N]
        alloc = {t: 1 for t in order}
        while sum(alloc.values()) < DRILL_N:
            t = max(order, key=lambda t: (cnt[t] / alloc[t], err.get(t, 0)))
            alloc[t] += 1
        return alloc

    # ---------- validation ----------
    def check_header(self, data, path_name, E):
        date = data.get("date", "")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
            E("date must be YYYY-MM-DD")
        if path_name and path_name != date:
            E(f"file name {path_name}.json does not match date {date}")
        stories = data.get("stories", [])
        if not isinstance(stories, list) or len(stories) > 1:
            E("stories must be a list with 0 or 1 story")
            return date, None
        if stories and stories[0].get("id") != f"{date}-1":
            E(f"story id must be '{date}-1'")
        if not stories and not data.get("drill"):
            E("a day needs a story, a drill, or both")
        return date, stories

    def validate(self, data):
        errors, warnings = [], []
        E = errors.append
        date = data["date"]
        stories = data.get("stories", [])
        if stories:
            self.validate_story(stories[0], date, E)
        if data.get("drill"):
            self.validate_drill(data["drill"], date, E)
        if self.check_queue:
            n_words = len(self.selection(date))
            if n_words >= MIN_WORDS and not stories:
                E(f"{n_words} review words today: the story is required")
            if n_words < MIN_WORDS and stories:
                E(f"only {n_words} review word(s) today (need {MIN_WORDS}): leave stories empty")
            if self.new_mistakes(date) and not data.get("drill"):
                E("there are new Part 5/6 mistakes: the drill is required")
            if not self.new_mistakes(date) and data.get("drill"):
                E("no new Part 5/6 mistakes since the last drill: remove the drill")
        return errors, warnings

    def validate_story(self, s, date, E):
        P = "story"
        for k in ("title", "summaryVi"):
            if not str(s.get(k, "")).strip():
                E(f"{P}: missing {k}")
        if s.get("genre") not in GENRES:
            E(f"{P}: genre must be one of {sorted(GENRES)}")
        paras = s.get("paragraphs")
        if not isinstance(paras, list) or not paras or not all(isinstance(p, str) and p.strip() for p in paras):
            E(f"{P}: paragraphs must be a non-empty list of strings")
            return
        words = s.get("words")
        if not isinstance(words, list) or not words:
            E(f"{P}: words must list the review words used")
            return
        n = word_count(paras)
        lo, hi = 250 + 10 * len(words), 450 + 14 * len(words)
        if not lo <= n <= hi:
            E(f"{P}: {n} words of text; with {len(words)} review words aim for {lo}-{hi}")

        keys = []
        for i, w in enumerate(words, 1):
            for k in ("key", "w", "pos", "def", "vi"):
                if not str(w.get(k, "")).strip():
                    E(f"words {i}: missing {k}")
            keys.append(w.get("key"))
        if len(set(keys)) != len(keys):
            E("words: duplicate keys")
        marked = {k for p in paras for _, k in marks(p)}
        for k in keys:
            if str(k).lower() not in marked:
                E(f"word {k}: not marked in the text (use [[shown form|{k}]])")
        for k in marked:
            if k not in {str(x).lower() for x in keys}:
                E(f"mark |{k}]] is not one of the review words")

        if self.check_queue:
            want = [e["key"] for e in self.selection(date)]
            missing = [k for k in want if k not in keys]
            extra = [k for k in keys if k not in want]
            if missing:
                E("today's review words missing from the story: " + ", ".join(missing))
            if extra:
                E("words not in today's list: " + ", ".join(extra))

        fill = s.get("fill")
        if not isinstance(fill, list) or not 4 <= len(fill) <= 6:
            E("fill: needs 4-6 items")
            fill = []
        for i, f in enumerate(fill, 1):
            if str(f.get("s", "")).count("____") != 1:
                E(f"fill {i}: s must contain exactly one ____")
            if f.get("key") not in keys:
                E(f"fill {i}: key must be one of the review words")
            if not isinstance(f.get("a"), list) or not f["a"]:
                E(f"fill {i}: a must be a non-empty list of accepted answers")
            if not str(f.get("e", "")).strip():
                E(f"fill {i}: missing e (Vietnamese explanation)")

    def validate_drill(self, d, date, E):
        P = "drill"
        mistakes = d.get("mistakes")
        if not isinstance(mistakes, list) or not mistakes:
            E(f"{P}: mistakes must list the wrong answers this drill is based on (use `start`)")
            mistakes = []
        if not isinstance(d.get("cutoff"), int):
            E(f"{P}: cutoff must be the time (ms) of the newest mistake (use `start`)")
        qs = d.get("questions")
        if not isinstance(qs, list) or len(qs) != DRILL_N:
            E(f"{P}: needs exactly {DRILL_N} questions")
            qs = []
        letters = Counter()
        old = {norm(m.get("q", "")) for m in mistakes}
        for i, q in enumerate(qs, 1):
            Q = f"{P} q{i}"
            if str(q.get("q", "")).count("____") != 1:
                E(f"{Q}: q must contain exactly one ____")
            if norm(q.get("q", "")) in old:
                E(f"{Q}: write a new sentence, not the one the learner got wrong")
            o = q.get("o")
            if not isinstance(o, list) or len(o) != 4 or not all(str(x).strip() for x in o) or len({norm(x) for x in o}) != 4:
                E(f"{Q}: o must be 4 different non-empty options")
            if q.get("a") not in (0, 1, 2, 3):
                E(f"{Q}: a must be 0-3")
            else:
                letters["ABCD"[q["a"]]] += 1
            if q.get("topic") not in TOPICS:
                E(f"{Q}: topic must be one of {sorted(TOPICS)}")
            e = str(q.get("e", ""))
            if not e.strip():
                E(f"{Q}: missing e (Vietnamese explanation)")
            if LETTER_REF.search(e):
                E(f"{Q}: the explanation must not refer to option letters (options are shuffled)")
        if letters and max(letters.values()) > 3:
            E(f"{P}: correct answers too often on one letter {dict(letters)}")

        need = {m.get("topic") for m in mistakes if m.get("topic") in TOPICS}
        plan = self.plan([m for m in mistakes if m.get("topic") in TOPICS]) if need else {}
        have = Counter(q.get("topic") for q in qs)
        for t in plan:
            if not have[t]:
                E(f"{P}: no question on '{t}' ({TOPICS[t]}), which the learner got wrong")
        for t in have:
            if t in TOPICS and t not in need:
                E(f"{P}: '{t}' was not among the mistakes; use only these topics: {sorted(need)}")

        tips = d.get("tips")
        if not isinstance(tips, list) or not tips:
            E(f"{P}: tips must give a short rule for each topic in the drill")
            tips = []
        tipped = set()
        for i, t in enumerate(tips, 1):
            if t.get("topic") not in TOPICS:
                E(f"{P} tip {i}: topic must be one of {sorted(TOPICS)}")
            tipped.add(t.get("topic"))
            if not 20 <= len(str(t.get("text", ""))) <= 450:
                E(f"{P} tip {i}: text must be 20-450 characters")
        for t in have:
            if t in TOPICS and t not in tipped:
                E(f"{P}: missing tip for '{t}'")

        if self.check_queue:
            new = self.new_mistakes(date)
            if new and sorted(m["key"] for m in mistakes) != sorted(m["key"] for m in new):
                E(f"{P}: mistakes do not match the queue; recreate the base with `start`")
            if new and d.get("cutoff") != max(m["t"] for m in new):
                E(f"{P}: cutoff does not match the newest mistake; recreate the base with `start`")

    # ---------- index ----------
    def summary(self, s):
        return {"id": s["id"], "title": s["title"], "genre": s["genre"], "n": len(s["words"]),
                "keys": [w["key"] for w in s["words"]]}

    def index_extra(self, data):
        d = data.get("drill")
        if not d:
            return {}
        return {"drill": {"id": data["date"] + "-drill", "n": len(d["questions"]), "wrong": len(d["mistakes"]),
                          "cutoff": d["cutoff"],
                          "topics": [TOPICS[t] for t in sorted({q["topic"] for q in d["questions"]})]}}

    def prepare(self, data):
        if data.get("drill"):
            data["topics"] = TOPICS
        return data

    # ---------- commands ----------
    def context(self):
        date = today_vn()
        sel = self.selection(date)
        print(f"Date (Vietnam): {date}")
        print(f"\n== Story: {len(sel)} review word(s) (max {MAX_WORDS}; no story if fewer than {MIN_WORDS})")
        for e in sel:
            why = f"quên {e.get('lapses', 0)}, khó {e.get('hard', 0)}" if (e.get("lapses") or e.get("hard")) else "mới thêm từ bài đọc"
            print(json.dumps({"key": e["key"], "w": e["w"], "pos": e.get("pos", ""), "vi": e.get("vi", ""),
                              "def": e.get("def", ""), "ex": e.get("ex", ""), "why": why}, ensure_ascii=False))
        new = self.new_mistakes(date)
        print(f"\n== Drill: {len(new)} new Part 5/6 mistake(s) since the last drill (no drill if 0)")
        for m in new:
            o = m.get("o", [])
            ch = o[m["chosen"]] if isinstance(m.get("chosen"), int) and m["chosen"] < len(o) else "(no answer)"
            print(f"- [{m['topic']}] Part {m.get('part')}: {m.get('q')} | options: {' / '.join(o)} | "
                  f"correct: {o[m['a']] if 0 <= m.get('a', -1) < len(o) else '?'} | learner chose: {ch}")
        if new:
            print("\nSuggested topics for the 7 questions: " +
                  ", ".join(f"{t} ({TOPICS[t]}) x{n}" for t, n in self.plan(new).items()))
        st = self.stats()
        if st:
            print("\nAll-time accuracy per type (Part 5/6, all devices):")
            for t, s in sorted(st.items(), key=lambda x: x[1]["c"] / max(1, x[1]["t"])):
                print(f"  {t:12} {s['c']}/{s['t']} correct" + (f" ({TOPICS[t]})" if t in TOPICS else ""))
        print("\nRecent days:")
        for p in self.day_files()[-7:]:
            d = load(p)
            parts = [f"story '{s['title']}' ({s['genre']})" for s in d.get("stories", [])]
            if d.get("drill"):
                parts.append("drill on " + ", ".join(sorted({q['topic'] for q in d['drill']['questions']})))
            print(f"- {d['date']}: " + "; ".join(parts))

    def start(self):
        date = today_vn()
        path = self.json_dir / f"{date}.json"
        if path.exists():
            print(f"{path.relative_to(ROOT)} already exists: the day is done.")
            return
        words, new = self.selection(date), self.new_mistakes(date)
        if len(words) < MIN_WORDS and not new:
            print(f"Nothing to write today: {len(words)} review word(s) and no new mistakes.")
            return
        data = {"date": date, "stories": []}
        if len(words) >= MIN_WORDS:
            data["stories"] = [{"id": f"{date}-1", "title": "", "genre": "", "summaryVi": "", "paragraphs": [],
                                "words": [], "fill": []}]
        if new:
            data["drill"] = {"cutoff": max(m["t"] for m in new),
                             "mistakes": [{k: m.get(k) for k in ("key", "topic", "part", "q", "o", "a", "chosen")}
                                          for m in new],
                             "tips": [], "questions": []}
        self.json_dir.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"Created {path.relative_to(ROOT)}: story {'needed' if data['stories'] else 'not needed'}, "
              f"drill {'needed' if new else 'not needed'}. Fill in the empty fields.")

    def main(self, doc):
        args = sys.argv[1:]
        if args == ["start"]:
            self.start()
            sys.exit(0)
        if args[:1] == ["validate"]:
            self.check_queue = True
        super().main(doc)


if __name__ == "__main__":
    Review().main(__doc__)
