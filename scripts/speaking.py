#!/usr/bin/env python3
"""Daily speaking dialogues: validate, build and inspect.

Source of truth:  data/speaking/json/YYYY-MM-DD.json   (5 dialogues per day)
Generated files:  data/speaking/YYYY-MM-DD.js, data/speaking/index.js

Usage:
  python3 scripts/speaking.py context            # recent situations + phrases already taught
  python3 scripts/speaking.py validate FILE.json # check one day file (exit 1 on error)
  python3 scripts/speaking.py build              # validate all days, regenerate the .js files
"""
from dailylib import Kind, example_for, load, marks

FIELDS = {
    "Daily life": "Đời sống hằng ngày", "Socialising": "Giao tiếp xã giao", "Workplace": "Công sở",
    "Meetings": "Họp hành", "Job interview": "Phỏng vấn xin việc", "Restaurant & Food": "Nhà hàng – Ẩm thực",
    "Shopping": "Mua sắm", "Travel": "Du lịch", "Health": "Sức khỏe", "Customer service": "Chăm sóc khách hàng",
    "Housing": "Nhà ở", "Phone calls": "Gọi điện thoại", "Negotiation": "Thương lượng",
    "Education": "Học tập", "Technology": "Công nghệ", "Banking & Money": "Ngân hàng – Tiền bạc",
}
LENGTHS = {"short": (6, 8), "medium": (12, 16), "long": (20, 28)}
LEVELS = {"B1", "B2", "C1"}
REGISTERS = {"informal": "Thân mật", "neutral": "Trung tính", "formal": "Trang trọng"}


class Speaking(Kind):
    dir = "speaking"
    js_index = "SPEAKING_INDEX"
    list_key = "dialogues"
    count = 5

    def taught(self, date):
        out = set()
        for d in self.days_before(date):
            for dl in d["dialogues"]:
                for ph in dl.get("phrases", []):
                    out.add(str(ph.get("key", "")).lower())
        return out

    def validate(self, data):
        errors, warnings = [], []
        E, W = errors.append, warnings.append
        taught = self.taught(data["date"])
        dls = data["dialogues"]
        if len({d.get("field") for d in dls}) != 5:
            E("the 5 dialogues need 5 different fields")
        lens = [d.get("length") for d in dls]
        if sorted(lens) != sorted(["short", "short", "medium", "medium", "long"]):
            E("lengths must be: 2 short, 2 medium, 1 long")
        today = set()
        for i, d in enumerate(dls, 1):
            P = f"dialogue {i}"
            for k in ("title", "setting", "settingVi"):
                if not str(d.get(k, "")).strip():
                    E(f"{P}: missing {k}")
            if d.get("field") not in FIELDS:
                E(f"{P}: field must be one of {sorted(FIELDS)}")
            if d.get("level") not in LEVELS:
                E(f"{P}: level must be one of {sorted(LEVELS)}")
            sp = d.get("speakers")
            if not isinstance(sp, list) or [s.get("id") for s in sp] != ["A", "B"]:
                E(f"{P}: speakers must be [A, B]")
            else:
                for s in sp:
                    if not str(s.get("name", "")).strip() or not str(s.get("role", "")).strip():
                        E(f"{P}: each speaker needs name and role")
                    if s.get("gender") not in ("male", "female"):
                        E(f"{P}: speaker gender must be male or female")
            lines = d.get("lines")
            if not isinstance(lines, list) or not lines:
                E(f"{P}: lines missing")
                continue
            lo, hi = LENGTHS.get(d.get("length"), (0, 999))
            if not lo <= len(lines) <= hi:
                E(f"{P}: {d.get('length')} dialogue needs {lo}-{hi} lines, has {len(lines)}")
            for j, ln in enumerate(lines, 1):
                if ln.get("s") not in ("A", "B"):
                    E(f"{P} line {j}: s must be A or B")
                if not str(ln.get("t", "")).strip() or not str(ln.get("vi", "")).strip():
                    E(f"{P} line {j}: needs t (English) and vi (Vietnamese)")
            if {ln.get("s") for ln in lines} != {"A", "B"}:
                E(f"{P}: both speakers must talk")

            phrases = d.get("phrases")
            if not isinstance(phrases, list) or not 5 <= len(phrases) <= 10:
                E(f"{P}: phrases must have 5-10 entries")
                continue
            keys = {}
            for j, ph in enumerate(phrases, 1):
                PP = f"{P} phrase {j}"
                for k in ("key", "phrase", "vi", "use", "register"):
                    if not str(ph.get(k, "")).strip():
                        E(f"{PP}: missing {k}")
                key = str(ph.get("key", "")).strip().lower()
                if key != ph.get("key"):
                    E(f"{PP}: key must be lower case without extra spaces")
                if key in keys:
                    E(f"{PP}: duplicate key '{key}'")
                keys[key] = ph
                if ph.get("register") not in REGISTERS:
                    E(f"{PP} ({key}): register must be one of {sorted(REGISTERS)}")
                alt = ph.get("alternatives", [])
                if not isinstance(alt, list) or len(alt) > 4 or not all(isinstance(x, str) for x in alt):
                    E(f"{PP} ({key}): alternatives must be a list of at most 4 strings")
                if key in taught:
                    E(f"{PP}: '{key}' was already taught on an earlier day")
                if key in today:
                    E(f"{PP}: '{key}' appears in two dialogues today")
                today.add(key)
            marked = set()
            for ln in lines:
                for shown, key in marks(ln.get("t", "")):
                    marked.add(key)
                    if key not in keys:
                        E(f"{P}: marked [[{shown}|{key}]] has no phrase entry '{key}'")
            for key in keys:
                if key not in marked:
                    E(f"{P}: phrase '{key}' is never marked in the lines")

            self.check_mcq(d.get("mcq"), 3, P, E, W)
            fill = d.get("fill")
            if not isinstance(fill, list) or len(fill) != 2:
                E(f"{P}: fill must have exactly 2 items")
            else:
                for j, f in enumerate(fill, 1):
                    FP = f"{P} fill {j}"
                    if str(f.get("s", "")).count("____") != 1:
                        E(f"{FP}: s must contain exactly one ____")
                    if str(f.get("phrase", "")).lower() not in keys:
                        E(f"{FP}: phrase must be a key of this dialogue's phrases")
                    a = f.get("a")
                    if not isinstance(a, list) or not a or not all(isinstance(x, str) and x.strip() for x in a):
                        E(f"{FP}: a must be a non-empty list of accepted answers")
                    if not str(f.get("e", "")).strip():
                        E(f"{FP}: missing e")
        return errors, warnings

    def prepare(self, data):
        for d in data["dialogues"]:
            texts = [ln["t"] for ln in d["lines"]]
            for ph in d["phrases"]:
                ph.setdefault("example", example_for(ph["key"], texts))
                ph["registerVi"] = REGISTERS[ph["register"]]
            d["fieldVi"] = FIELDS[d["field"]]
        return data

    def summary(self, d):
        return {"id": d["id"], "title": d["title"], "field": d["field"], "fieldVi": FIELDS[d["field"]],
                "length": d["length"], "level": d["level"], "settingVi": d["settingVi"],
                "lines": len(d["lines"]), "phrases": len(d["phrases"])}

    def context(self):
        print("Recent days (avoid repeating these situations):")
        for f in self.day_files()[-7:]:
            d = load(f)
            print(" ", d["date"], "|", "; ".join(f"{x['field']}: {x['title']}" for x in d["dialogues"]))
        taught = sorted(self.taught("9999-99-99"))
        print(f"\nPhrases already taught ({len(taught)}) - do NOT reuse any of them as phrase keys:")
        print(", ".join(taught) or "(none yet)")
        print("\nAllowed fields:", ", ".join(FIELDS))


if __name__ == "__main__":
    Speaking().main(__doc__)
