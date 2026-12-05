#!/usr/bin/env python3
"""Daily TOEIC-format reading practice (Part 5, 6, 7): validate, build and inspect.

Source of truth:  data/practice/json/YYYY-MM-DD.json
Generated files:  data/practice/YYYY-MM-DD.js and data/practice/index.js (loaded by practice.html)

Usage:
  python3 scripts/practice.py context            # what recent days covered (avoid repeats)
  python3 scripts/practice.py validate FILE.json # check one day file (exit 1 on error)
  python3 scripts/practice.py build              # validate all days, regenerate the .js files
"""
import re
from collections import Counter

from dailylib import Kind, load, WORD

TOPICS = {
    "wordform": "Từ loại", "verb": "Thì & thể động từ", "verbform": "To V / V-ing",
    "preposition": "Giới từ", "conjunction": "Liên từ & từ nối", "pronoun": "Đại từ",
    "relative": "Mệnh đề quan hệ", "comparison": "So sánh", "vocabulary": "Từ vựng & collocation",
}
P5_MIN = {"wordform": 6, "vocabulary": 6, "verb": 3, "preposition": 2, "conjunction": 2}
P5_MAX = 10
LABELS = {"E-mail", "Letter", "Memo", "Notice", "Announcement", "Advertisement", "Article", "Review",
          "Web page", "Form", "Invoice", "Schedule", "Text-message chain", "Online chat discussion",
          "Press release", "Instructions", "Survey"}
P6_KINDS = {"word", "grammar", "vocabulary", "sentence"}
P7_TYPES = {"single": 1, "double": 2, "triple": 3}
MARKER = re.compile(r"\[(\d)\]")


def norm(t):
    return re.sub(r"[^a-z0-9]+", " ", str(t).lower()).strip()


def words(paras):
    return len(WORD.findall(" ".join(paras)))


class Practice(Kind):
    dir = "practice"
    js_index = "PRACTICE_INDEX"
    list_key = "sections"
    count = 3

    def check_q(self, q, P, E, need_q=True, blank=False):
        o = q.get("o")
        if need_q and not str(q.get("q", "")).strip():
            E(f"{P}: missing q")
        if blank and str(q.get("q", "")).count("____") != 1:
            E(f"{P}: q must contain exactly one ____")
        if not str(q.get("e", "")).strip():
            E(f"{P}: missing e (Vietnamese explanation)")
        if re.search(r"\(\s*[ABCD]\s*\)|đáp án [ABCD]\b", str(q.get("e", ""))):
            E(f"{P}: e must not refer to option letters (A)-(D)")
        if not isinstance(o, list) or len(o) != 4 or len({norm(x) for x in o}) != 4 or not all(str(x).strip() for x in o):
            E(f"{P}: needs 4 different non-empty options")
        if q.get("a") not in (0, 1, 2, 3):
            E(f"{P}: a must be 0-3")
        return q.get("a")

    def check_paras(self, paras, P, E, lo, hi):
        if not isinstance(paras, list) or not paras or not all(isinstance(p, str) and p.strip() for p in paras):
            E(f"{P}: paragraphs must be a non-empty list of strings")
            return ""
        n = words(paras)
        if not lo <= n <= hi:
            E(f"{P}: {n} words (need {lo}-{hi})")
        return " ".join(paras)

    def validate(self, data):
        errors, warnings = [], []
        E, W = errors.append, warnings.append
        date = data["date"]
        s5, s6, s7 = data["sections"]
        for s, part in ((s5, 5), (s6, 6), (s7, 7)):
            if s.get("part") != part:
                E(f"section {s.get('id')}: part must be {part}")

        # ---- Part 5 ----
        qs = s5.get("questions")
        earlier = {norm(q["q"]) for d in self.days_before(date) for q in d["sections"][0].get("questions", [])}
        if not isinstance(qs, list) or len(qs) != 30:
            E("part 5: needs exactly 30 questions")
            qs = []
        letters, topics = Counter(), Counter()
        for i, q in enumerate(qs, 1):
            letters[self.check_q(q, f"part 5 q{i}", E, blank=True)] += 1
            if q.get("topic") not in TOPICS:
                E(f"part 5 q{i}: topic must be one of {sorted(TOPICS)}")
            topics[q.get("topic")] += 1
            if norm(q.get("q", "")) in earlier:
                E(f"part 5 q{i}: same sentence as an earlier day")
        if qs:
            for t, lo in P5_MIN.items():
                if topics[t] < lo:
                    E(f"part 5: needs at least {lo} '{t}' questions (has {topics[t]})")
            for t, n in topics.items():
                if n > P5_MAX:
                    E(f"part 5: at most {P5_MAX} '{t}' questions (has {n})")
            for a in range(4):
                if not 4 <= letters[a] <= 12:
                    E(f"part 5: answer {'ABCD'[a]} is correct {letters[a]} times (keep each letter 4-12)")
            if len({norm(q.get('q', '')) for q in qs}) != len(qs):
                E("part 5: duplicate questions")

        # ---- Part 6 ----
        all_letters = Counter()
        ps = s6.get("passages")
        if not isinstance(ps, list) or len(ps) != 2:
            E("part 6: needs exactly 2 passages")
            ps = []
        for i, p in enumerate(ps, 1):
            P = f"part 6 passage {i}"
            if not str(p.get("title", "")).strip():
                E(f"{P}: missing title (Vietnamese)")
            if p.get("label") not in LABELS:
                E(f"{P}: label must be one of {sorted(LABELS)}")
            text = self.check_paras(p.get("paragraphs"), P, E, 90, 220)
            found = [int(m) for m in MARKER.findall(text)]
            if found != [1, 2, 3, 4]:
                E(f"{P}: blanks [1] [2] [3] [4] must each appear once, in order (found {found})")
            pq = p.get("questions")
            if not isinstance(pq, list) or len(pq) != 4:
                E(f"{P}: needs exactly 4 questions")
                continue
            kinds = []
            for j, q in enumerate(pq, 1):
                all_letters[self.check_q(q, f"{P} q{j}", E, need_q=False)] += 1
                if q.get("kind") not in P6_KINDS:
                    E(f"{P} q{j}: kind must be one of {sorted(P6_KINDS)}")
                kinds.append(q.get("kind"))
                if q.get("kind") != "sentence" and q.get("topic") not in TOPICS:
                    E(f"{P} q{j}: blanks other than 'sentence' need a topic from {sorted(TOPICS)}")
            if kinds.count("sentence") != 1:
                E(f"{P}: exactly one question must be kind 'sentence' (choose the sentence that fits)")

        # ---- Part 7 ----
        ps = s7.get("passages")
        if not isinstance(ps, list) or len(ps) != 3:
            E("part 7: needs exactly 3 passages")
            ps = []
        total, multi = 0, 0
        for i, p in enumerate(ps, 1):
            P = f"part 7 passage {i}"
            if not str(p.get("title", "")).strip():
                E(f"{P}: missing title (Vietnamese)")
            t = p.get("type")
            if t not in P7_TYPES:
                E(f"{P}: type must be single, double or triple")
                continue
            texts = p.get("texts")
            if not isinstance(texts, list) or len(texts) != P7_TYPES[t]:
                E(f"{P}: a {t} passage needs {P7_TYPES[t]} text(s)")
                continue
            for k, tx in enumerate(texts, 1):
                if tx.get("label") not in LABELS:
                    E(f"{P} text {k}: label must be one of {sorted(LABELS)}")
                self.check_paras(tx.get("paragraphs"), f"{P} text {k}", E, 50 if t != "single" else 70, 260)
            pq = p.get("questions")
            n = len(pq) if isinstance(pq, list) else 0
            if t == "single" and not 2 <= n <= 4:
                E(f"{P}: a single passage needs 2-4 questions")
            if t != "single":
                multi += 1
                if n != 5:
                    E(f"{P}: a {t} passage needs exactly 5 questions")
            for j, q in enumerate(pq or [], 1):
                all_letters[self.check_q(q, f"{P} q{j}", E)] += 1
            total += n
        if ps and multi < 1:
            E("part 7: at least one passage must be double or triple")
        if ps and not 9 <= total <= 13:
            E(f"part 7: {total} questions in total (need 9-13)")
        n67 = sum(all_letters.values())
        if n67 and max(all_letters.values()) > 0.45 * n67:
            E("part 6+7: one answer letter is correct too often; vary the correct position")

        # ---- vocab ----
        voc = data.get("vocab")
        alltext = " ".join(
            " ".join(p.get("paragraphs", [])) for p in s6.get("passages", []) or []
        ) + " " + " ".join(
            " ".join(tx.get("paragraphs", [])) for p in s7.get("passages", []) or [] for tx in p.get("texts", []) or []
        )
        if not isinstance(voc, list) or not 8 <= len(voc) <= 12:
            E("vocab: needs 8-12 TOEIC words taken from the Part 6/7 texts")
            voc = []
        for i, v in enumerate(voc, 1):
            for k in ("word", "pos", "vi", "ex"):
                if not str(v.get(k, "")).strip():
                    E(f"vocab {i}: missing {k}")
            w = str(v.get("word", "")).lower()
            stem = w[:max(4, len(w) - 2)]
            if stem and stem not in alltext.lower():
                E(f"vocab {i} ({w}): not found in the Part 6/7 texts")
        return errors, warnings

    def summary(self, s):
        if s["part"] == 5:
            return {"id": s["id"], "part": 5, "n": len(s["questions"])}
        return {"id": s["id"], "part": s["part"], "n": sum(len(p["questions"]) for p in s["passages"]),
                "titles": [p["title"] for p in s["passages"]]}

    def prepare(self, data):
        data["topics"] = TOPICS
        return data

    def context(self):
        days = [load(p) for p in self.day_files()][-14:]
        print("Part 5 topics: " + ", ".join(f"{k} ({v})" for k, v in TOPICS.items()))
        print(f"\nLast {len(days)} day(s):")
        for d in days:
            s5, s6, s7 = d["sections"]
            print(f"- {d['date']}")
            print("  P6: " + " | ".join(f"{p['label']}: {p['title']}" for p in s6["passages"]))
            print("  P7: " + " | ".join(f"{p['type']} {'+'.join(t['label'] for t in p['texts'])}: {p['title']}"
                                         for p in s7["passages"]))
            vocab_answers = [q["o"][q["a"]] for q in s5["questions"] if q.get("topic") == "vocabulary"]
            print("  P5 vocabulary answers (do not test again): " + ", ".join(vocab_answers))
            print("  vocab: " + ", ".join(v["word"] for v in d.get("vocab", [])))


if __name__ == "__main__":
    Practice().main(__doc__)
