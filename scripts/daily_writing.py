#!/usr/bin/env python3
"""Daily writing models ("Viết mỗi ngày"): validate, build and inspect.

Source of truth:  data/dwriting/json/YYYY-MM-DD.json   (3 model texts per day)
Generated files:  data/dwriting/YYYY-MM-DD.js, data/dwriting/index.js

Usage:
  python3 scripts/daily_writing.py context            # recent types/topics + linking phrases already taught
  python3 scripts/daily_writing.py validate FILE.json # check one day file (exit 1 on error)
  python3 scripts/daily_writing.py build              # validate all days, regenerate the .js files
"""
from collections import Counter

from dailylib import Kind, contains_phrase, example_for, marks, word_count

TYPES = {
    "Email": "Email", "Opinion essay": "Bài nêu quan điểm", "Narrative": "Kể chuyện",
    "Description": "Mô tả", "Review": "Bài đánh giá", "Complaint letter": "Thư phàn nàn",
    "Blog post": "Bài blog", "Report": "Báo cáo ngắn", "Advice letter": "Thư khuyên nhủ",
    "Comparison": "Bài so sánh",
}
FUNCS = {
    "addition": "Thêm ý", "contrast": "Đối lập – nhượng bộ", "cause": "Nguyên nhân – kết quả",
    "example": "Ví dụ – làm rõ", "sequence": "Trình tự – thời gian", "conclusion": "Kết luận – tóm lại",
    "emphasis": "Nhấn mạnh – quan điểm", "reference": "Quy chiếu (nối với ý trước)",
}
LEVELS = {"B1", "B2", "C1"}


class DailyWriting(Kind):
    dir = "dwriting"
    js_index = "DWRITING_INDEX"
    list_key = "pieces"
    count = 3
    ONE_FROM = "2026-12-14"   # learner asked for a single piece per set (Mon/Wed/Fri)

    def check_header(self, data, path_name, E):
        self.count = 1 if str(data.get("date", "")) >= self.ONE_FROM else 3
        return super().check_header(data, path_name, E)

    def taught(self, date):
        c = Counter()
        for d in self.days_before(date):
            for p in d["pieces"]:
                for l in p.get("linkers", []):
                    c[str(l.get("key", "")).lower()] += 1
        return c

    def validate(self, data):
        errors, warnings = [], []
        E, W = errors.append, warnings.append
        date = data["date"]
        taught = self.taught(date)
        pieces = data["pieces"]
        n = len(pieces)
        if len({p.get("type") for p in pieces}) != n:
            E(f"the {n} pieces need {n} different types")
        if len({str(p.get("topic", "")).lower() for p in pieces}) != n:
            E(f"the {n} pieces need {n} different topics")
        if n == 1:
            prev = self.days_before(date)[-1:]
            if prev and pieces[0].get("type") in {p.get("type") for p in prev[0]["pieces"][-1:]}:
                E(f"type {pieces[0].get('type')} was used in the previous set ({prev[0]['date']}); pick another")
        for i, p in enumerate(pieces, 1):
            P = f"piece {i}"
            for k in ("title", "topic", "summaryVi", "context"):
                if not str(p.get(k, "")).strip():
                    E(f"{P}: missing {k}")
            if p.get("type") not in TYPES:
                E(f"{P}: type must be one of {sorted(TYPES)}")
            if p.get("level") not in LEVELS:
                E(f"{P}: level must be one of {sorted(LEVELS)}")
            paras = p.get("paragraphs")
            if not isinstance(paras, list) or not 3 <= len(paras) <= 7 or not all(isinstance(x, str) and x.strip() for x in paras):
                E(f"{P}: paragraphs must be a list of 3-7 strings")
                continue
            n = word_count(paras)
            if not 170 <= n <= 300:
                E(f"{P}: {n} words (expected 180-280)")
            struct = p.get("structure")
            if not isinstance(struct, list) or len(struct) != len(paras) or not all(str(x).strip() for x in struct):
                E(f"{P}: structure needs one Vietnamese note per paragraph ({len(paras)})")

            linkers = p.get("linkers")
            if not isinstance(linkers, list) or not 6 <= len(linkers) <= 12:
                E(f"{P}: linkers must have 6-12 entries")
                continue
            keys = {}
            for j, l in enumerate(linkers, 1):
                LP = f"{P} linker {j}"
                for k in ("key", "phrase", "func", "vi", "usage"):
                    if not str(l.get(k, "")).strip():
                        E(f"{LP}: missing {k}")
                key = str(l.get("key", "")).strip().lower()
                if key != l.get("key"):
                    E(f"{LP}: key must be lower case without extra spaces")
                if key in keys:
                    E(f"{LP}: duplicate key '{key}'")
                keys[key] = l
                if l.get("func") not in FUNCS:
                    E(f"{LP} ({key}): func must be one of {sorted(FUNCS)}")
                alt = l.get("alternatives", [])
                if not isinstance(alt, list) or len(alt) > 4 or not all(isinstance(x, str) for x in alt):
                    E(f"{LP} ({key}): alternatives must be a list of at most 4 strings")
            new = [k for k in keys if k not in taught]
            if len(new) < 3:
                E(f"{P}: at least 3 linking phrases must be new (not taught on earlier days); new now: {new}")
            used_funcs = {l.get("func") for l in linkers}
            if len(used_funcs) < 4:
                W(f"{P}: only {len(used_funcs)} functions used; aim for 4 or more")
            marked = set()
            for para in paras:
                for shown, key in marks(para):
                    marked.add(key)
                    if key not in keys:
                        E(f"{P}: marked [[{shown}|{key}]] has no linker entry '{key}'")
            for key in keys:
                if key not in marked:
                    E(f"{P}: linker '{key}' is never marked in the text")

            self.check_mcq(p.get("choose"), 4, P + " choose", E, W, blank=True)
            combine = p.get("combine")
            if not isinstance(combine, list) or len(combine) != 2:
                E(f"{P}: combine must have exactly 2 items")
            else:
                for j, c in enumerate(combine, 1):
                    CP = f"{P} combine {j}"
                    for k in ("a", "b", "use", "e"):
                        if not str(c.get(k, "")).strip():
                            E(f"{CP}: missing {k}")
                    ans = c.get("answers")
                    if not isinstance(ans, list) or not ans or not all(isinstance(x, str) and x.strip() for x in ans):
                        E(f"{CP}: answers must be a non-empty list")
                    elif not all(contains_phrase(x, c.get("use", "")) for x in ans):
                        E(f"{CP}: every answer must contain the phrase '{c.get('use')}'")

            task = p.get("task") or {}
            for k in ("prompt", "promptVi"):
                if not str(task.get(k, "")).strip():
                    E(f"{P} task: missing {k}")
            wr = task.get("words")
            if not (isinstance(wr, list) and len(wr) == 2 and all(isinstance(x, int) for x in wr) and 50 <= wr[0] < wr[1] <= 400):
                E(f"{P} task: words must be [min, max], e.g. [150, 220]")
            tg = task.get("targets")
            if not isinstance(tg, list) or not 4 <= len(tg) <= 8 or not all(isinstance(x, str) and x.strip() for x in tg):
                E(f"{P} task: targets must be 4-8 phrases to try")
        return errors, warnings

    def prepare(self, data):
        for p in data["pieces"]:
            for l in p["linkers"]:
                l.setdefault("example", example_for(l["key"], p["paragraphs"]))
                l["funcVi"] = FUNCS[l["func"]]
            p["typeVi"] = TYPES[p["type"]]
        data["funcs"] = FUNCS
        return data

    def summary(self, p):
        return {"id": p["id"], "title": p["title"], "type": p["type"], "typeVi": TYPES[p["type"]],
                "topic": p["topic"], "level": p["level"], "summaryVi": p["summaryVi"],
                "words": word_count(p["paragraphs"]), "linkers": len(p["linkers"])}

    def context(self):
        files = self.day_files()
        print("Recent days (avoid repeating these types/topics):")
        for f in files[-7:]:
            from dailylib import load
            d = load(f)
            print(" ", d["date"], "|", "; ".join(f"{p['type']}: {p['topic']}" for p in d["pieces"]))
        taught = self.taught("9999-99-99")
        print(f"\nLinking phrases already taught ({len(taught)}), with times used. Re-using a few is fine,"
              " but each piece needs at least 3 NEW ones:")
        print(", ".join(f"{k} ({n})" for k, n in sorted(taught.items())) or "(none yet)")
        print("\nAllowed types:", ", ".join(TYPES))
        print("Allowed funcs:", ", ".join(FUNCS))


if __name__ == "__main__":
    DailyWriting().main(__doc__)
