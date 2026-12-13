# Daily writing models: generation guide

This file is the full brief for the scheduled task that writes **1 model text** every Monday, Wednesday and Friday for the
"🖊️ Viết mỗi ngày" tab (`daily-writing.html`). The learner is Vietnamese, around TOEIC 600–800 (CEFR B1+/B2).
Their goal: learn **how sentences and paragraphs connect**: linking words, transition phrases and
reference words, and which ones are used together. Then they write their own text below each model.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/dwriting/json/DATE.json` already exists, stop: that day is done.
2. Read `data/dwriting/json/2026-12-04.json`. It is a complete, valid example of the format and of the quality
   expected. Do not copy its texts, topics or tasks.
3. Run `python3 scripts/daily_writing.py context`. It shows the types and topics of the last 7 days and every
   linking phrase already taught.
4. Write `data/dwriting/json/DATE.json`.
5. Run `python3 scripts/daily_writing.py validate data/dwriting/json/DATE.json`. Fix every ERROR and run it
   again until it prints `OK`. Fix WARN lines when reasonable.
6. Run `python3 scripts/daily_writing.py build` (it must exit 0).
7. Re-read the text as an editor: natural English, every marked phrase used correctly with correct
   punctuation, exactly one correct answer per question, natural Vietnamese.
8. Commit only `data/dwriting/` with the message `Add daily writing DATE` and push to `main`
   (`git push origin HEAD:main`). If the push is rejected because main moved, `git pull --rebase origin main`
   and push again.

## What to write

- **1 piece per set** (days before 2026-12-14 had 3). Types: Email, Opinion essay, Narrative,
  Description, Review, Complaint letter, Blog post, Report, Advice letter, Comparison. The type **must differ**
  from the previous set's last piece; prefer types and topics not used in the last 7 sets. Topics should vary widely: work, study, travel, technology, health,
  environment, city life, family, money, hobbies, culture, food and so on.
- **Level** B1 or B2 (mostly B2). **Length** 180–280 words, 3–7 paragraphs (an email may have a greeting
  and a sign-off as their own short paragraphs).
- `context`: the situation or exam-style question the model text answers (English, 1–2 sentences).
- Write natural, well-organised texts with **clear cohesion**. That is the whole point: every paragraph
  should have a clear job, and sentences should flow into each other.

### Linking phrases (`linkers`, 6–12 per piece)

- Mark each linking device in the text with `[[shown text|key]]`, e.g. `[[As a result,|as a result]]`.
  `key` is a short lower-case name; the same key can be marked more than once (for split patterns such as
  `[[Not only|not only ... but also]] … [[but it also|not only ... but also]]`).
- Cover **at least 4 different functions** per piece: addition, contrast, cause, example, sequence,
  conclusion, emphasis, reference. Include reference devices (this/these + noun, such, the former…) and
  multi-word phrases learners can reuse (e.g. "The main reason… is that", "What I do remember is…").
- **At least 3 phrases per piece must be new** (never taught on earlier days, see `context`). Re-using a few
  common ones is fine and helps memory.
- For each linker give: `key`; `phrase` (how it is written, with its comma or pattern, e.g. `Not only… but
  (it) also…`); `func`; `vi` (short Vietnamese meaning); `usage` (Vietnamese: position in the sentence,
  punctuation, what follows it, a common mistake to avoid); `alternatives` (0–3 phrases with the same function).
  Do not write `example`: the build script fills it from the text.
- `structure`: one Vietnamese note per paragraph explaining the paragraph's job and which linkers make it flow.

### Exercises

- `choose`: exactly 4 multiple-choice questions. `q` is a new sentence (not from the text) with one `____`
  where a linker belongs; 4 options; `a` = index of the correct one; `e` = Vietnamese explanation. Wrong
  options must be clearly wrong in that sentence (wrong function or wrong grammar).
- `combine`: exactly 2 items: two short sentences `a` and `b`, the linker to use (`use`), `answers` (1–3
  correct combined sentences; every answer must contain the `use` phrase; write split patterns with "..."
  such as `Not only ... but ... also`), and `e` (Vietnamese note on punctuation and word order).

### The learner's task (`task`)

- `prompt` (English) and `promptVi`: a writing task of the **same type** as the model, on a related but
  different topic, so the learner can reuse the structure.
- `words`: `[min, max]`, e.g. `[150, 220]`.
- `targets`: 4–8 phrases from the model that the learner should try to use. The page ticks each one
  automatically when the learner's text contains it (case-insensitive; use "..." for split patterns, e.g.
  `The main reason ... is that`).

The validator enforces the structure (1 piece, id `DATE-1`, type different from the previous set, word counts, every marked key has a
linker entry and vice versa, 3+ new linkers, 4 choose + 2 combine, task fields).
