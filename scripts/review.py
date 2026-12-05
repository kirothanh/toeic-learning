#!/usr/bin/env python3
"""Daily review story built from the learner's hard words (tab "🔁 Ôn từ", review.html).

Input:            data/review/queue.json   (synced from the learner's browser; words rated Quên/Khó
                                            or added to SRS from a reading)
Source of truth:  data/review/json/YYYY-MM-DD.json
Generated files:  data/review/YYYY-MM-DD.js and data/review/index.js

Usage:
  python3 scripts/review.py context            # the words to use today (in priority order) + recent stories
  python3 scripts/review.py validate FILE.json # check one day file against today's word list
  python3 scripts/review.py build              # validate all days, regenerate the .js files
"""
import json
import sys
from datetime import datetime, timezone, timedelta

from dailylib import Kind, load, marks, word_count, ROOT

QUEUE = ROOT / "data" / "review" / "queue.json"
MAX_WORDS = 25
MIN_WORDS = 5
GENRES = {"Short story", "News article", "Explainer", "Opinion", "Diary", "Letter"}
VN = timezone(timedelta(hours=7))


def vn_date(ms):
    return datetime.fromtimestamp(ms / 1000, VN).strftime("%Y-%m-%d")


class Review(Kind):
    dir = "review"
    js_index = "REVIEW_INDEX"
    list_key = "stories"
    count = 1
    check_queue = False   # only the validate command checks the day against the current queue

    def queue(self):
        if not QUEUE.exists():
            return {}
        return load(QUEUE).get("words", {})

    def selection(self, date):
        """Words for DATE: most-forgotten first, then most recent. Words that were only added from a reading
        (never rated Quên/Khó) are used once: skipped if an earlier review story already used them."""
        used = {}
        for d in self.days_before(date):
            for w in d["stories"][0].get("words", []):
                used.setdefault(w["key"], d["date"])
        out = []
        for key, e in self.queue().items():
            fresh = not e.get("lapses") and not e.get("hard")
            if fresh and key in used and used[key] >= vn_date(e.get("added", 0)):
                continue
            out.append(dict(e, key=key))
        out.sort(key=lambda e: (-(2 * e.get("lapses", 0) + e.get("hard", 0)), -e.get("t", 0)))
        return out[:MAX_WORDS]

    def validate(self, data):
        errors, warnings = [], []
        E, W = errors.append, warnings.append
        s = data["stories"][0]
        P = "story"
        for k in ("title", "summaryVi"):
            if not str(s.get(k, "")).strip():
                E(f"{P}: missing {k}")
        if s.get("genre") not in GENRES:
            E(f"{P}: genre must be one of {sorted(GENRES)}")
        paras = s.get("paragraphs")
        if not isinstance(paras, list) or not paras or not all(isinstance(p, str) and p.strip() for p in paras):
            E(f"{P}: paragraphs must be a non-empty list of strings")
            return errors, warnings
        words = s.get("words")
        if not isinstance(words, list) or not words:
            E(f"{P}: words must list the review words used")
            return errors, warnings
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
            want = [e["key"] for e in self.selection(data["date"])]
            if len(want) < MIN_WORDS:
                E(f"only {len(want)} review word(s) today: no story needed (need at least {MIN_WORDS})")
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
        return errors, warnings

    def summary(self, s):
        return {"id": s["id"], "title": s["title"], "genre": s["genre"], "n": len(s["words"]),
                "keys": [w["key"] for w in s["words"]]}

    def context(self):
        days = [load(p) for p in self.day_files()][-7:]
        date = datetime.now(VN)
        if date.hour >= 22:
            date += timedelta(days=1)
        date = date.strftime("%Y-%m-%d")
        sel = self.selection(date)
        print(f"Date (Vietnam): {date}")
        print(f"Review words for today: {len(sel)} (max {MAX_WORDS}; no story if fewer than {MIN_WORDS})")
        for e in sel:
            why = f"quên {e.get('lapses', 0)}, khó {e.get('hard', 0)}" if (e.get("lapses") or e.get("hard")) else "mới thêm từ bài đọc"
            print(json.dumps({"key": e["key"], "w": e["w"], "pos": e.get("pos", ""), "vi": e.get("vi", ""),
                              "def": e.get("def", ""), "ex": e.get("ex", ""), "why": why}, ensure_ascii=False))
        print("\nRecent review stories:")
        for d in days:
            s = d["stories"][0]
            print(f"- {d['date']}: {s['title']} ({s['genre']}, {len(s['words'])} words)")

    def main(self, doc):
        if sys.argv[1:2] == ["validate"]:
            self.check_queue = True
        super().main(doc)


if __name__ == "__main__":
    Review().main(__doc__)
