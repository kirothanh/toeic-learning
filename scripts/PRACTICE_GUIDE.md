# Daily TOEIC reading practice — generation guide

This file is the full brief for the scheduled task that writes **one TOEIC-format reading set every day** for
the "🎯 Luyện đề" tab (`practice.html`), plus **10 collocation questions** (section 4). The learner is Vietnamese, TOEIC ~600 aiming for 800+ in Reading.
The set must feel like the real test (ETS style): same question types, same business/everyday contexts,
same traps. Explanations are in Vietnamese and teach *why*, so the learner can spot the pattern next time.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/practice/json/DATE.json` already exists, stop: that day is done.
2. Run `python3 scripts/practice.py context`. It shows recent Part 6/7 topics, Part 5 vocabulary answers,
   vocab words and collocations already taught. Use **new** scenarios, document types, words and collocations.
3. Write `data/practice/json/DATE.json` following the format below. `data/practice/json/2026-12-07.json` is
   a complete example of the expected quality and style (4 sections: Part 5, 6, 7 and collocations).
4. Run `python3 scripts/practice.py validate data/practice/json/DATE.json`. Fix every ERROR and run it
   again until it prints `OK`.
5. Run `python3 scripts/practice.py build` (it must exit 0).
6. **Solve the whole set yourself as a strict test-taker**, without looking at `a`: for every question,
   check that exactly one option is correct, that the other three are clearly wrong (grammar, meaning or
   collocation), and that the explanation matches. Fix anything ambiguous. This step matters most.
7. Commit only `data/practice/` with the message `Add daily practice DATE` and push to `main`.
   If the push is rejected because the remote moved, `git pull --rebase` and push again.

## Part 5 — 30 incomplete sentences

- One business-English sentence each (offices, hotels, shops, travel, HR, finance, events, manufacturing),
  12–25 words, with exactly one `____`.
- Topics (`topic`) and how many: `wordform` 7–9, `vocabulary` 7–9, `verb` (tense, voice, agreement) 3–5,
  `preposition` 2–4, `conjunction` (conjunctions and linking adverbs) 2–4, and 1–2 each of `pronoun`,
  `relative`, `comparison`, `verbform` (to V / V-ing / bare infinitive).
- Word-form questions: the 4 options share one root (`efficient / efficiency / efficiently / efficiencies`).
- Vocabulary questions: 4 words of the same part of speech; the key is a typical TOEIC collocation
  (`meet a deadline`, `proof of purchase`, `be promoted to`). Do not reuse the vocabulary answers listed by
  `context`. Avoid pairs that are both acceptable (e.g. *high demand* / *strong demand*).
- Spread the correct answer: each letter A–D is correct 6–9 times out of 30.
- `e`: Vietnamese, 1–2 sentences: the clue in the sentence (position, signal word, collocation) and why the
  tempting wrong option fails. Never refer to option letters like "(A)" (options are shown in this order,
  but keep explanations letter-free).
- `vi`: a natural Vietnamese translation of the **whole sentence with the correct answer filled in** (shown
  after the learner answers). Translate the meaning, not word by word; keep names and numbers.

## Part 6 — 2 passages × 4 blanks

- Each passage 110–200 words: e-mail, letter, memo, notice, advertisement, article or instructions.
- Blanks `[1]`–`[4]` appear once each, in order, in the paragraphs. Questions have no `q` (the page shows
  "Chỗ trống [n]"); each has `kind`: `word` (word form), `grammar` (tense, preposition, pronoun…),
  `vocabulary` (meaning, linking adverb) or `sentence`. Every non-`sentence` question also has a Part 5
  `topic` (same list as Part 5: `wordform`, `verb`, `verbform`, …): the learner's weak-topic drill uses it.
- Exactly **one `sentence` question per passage**: 4 full sentences; the correct one must connect to the
  sentences before *and* after the blank (pronoun, topic, logic). The wrong ones should be on-topic enough
  to be tempting but break the logic.
- At least one blank per passage must need context beyond its own sentence (tense from the date, a pronoun
  referring back, a linking adverb).

## Part 7 — 3 sets, 9–13 questions in total

- Two **single** passages (70–250 words, 2–4 questions each) and one **double or triple** passage
  (each text 50–250 words, exactly 5 questions, at least 1 question that needs information from two texts).
- Vary document types day to day: text-message chain, online chat, e-mail, article, notice, form, invoice,
  schedule, review, Web page, advertisement, press release.
- Question types to mix: main purpose, detail, NOT true, inference ("most likely"), vocabulary
  ("The word X in paragraph N is closest in meaning to"), the meaning of a chat line ("At 9:20 A.M., what
  does X mean when she writes, '...'?"), and sometimes sentence insertion (mark `[1]`–`[4]` in the text and
  ask "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?").
- Never cite line numbers (lines depend on screen width); cite paragraphs only.
- The correct option should usually **paraphrase** the text; wrong options reuse words from the text.
- Text formatting: one string per paragraph; use `\n` for line breaks inside headers (`To:`, `From:`), chat
  turns (`Name (time)\nmessage`), and table-like lines. No HTML, no markdown.

## Collocations — 10 questions (section 4, `"part": "C"`)

Part 5-style questions that test only **collocations**: which word naturally goes with another. Not part of
the timed test; the learner does them after Part 7 and can add them to SRS.

- One business/everyday sentence each (12–25 words) with exactly one `____`; 4 options of the same part of
  speech; exactly one forms the collocation. Never offer two options that both collocate (e.g. *make* and
  *give* a speech, *strongly* and *highly* recommended): solve each one strictly.
- Mix the kinds over the 10: verb + noun (`secure a contract`, `meet a deadline`), adjective + noun
  (`solid reputation`), adverb + adjective/participle (`highly recommended`), noun/adjective/verb +
  preposition (`subject to`, `take part in`), fixed expressions (`make the most of`).
- `colloc`: the collocation in its base form ("reach an agreement"); it must contain the correct option.
  `cvi`: its short Vietnamese meaning. `e`: Vietnamese: what the collocation means and why the other three
  don't go with that word. `vi`: Vietnamese translation of the completed sentence.
- Do not reuse collocations listed by `context`, nor today's Part 5 vocabulary answers. Each letter is
  correct at most 4 times out of 10.

## Vocabulary — 8–12 words

Useful TOEIC words or phrases that appear in the Part 6/7 texts (`word`, `pos`, `vi` = short Vietnamese
meaning in context, `ex` = the sentence from the text).

## JSON format

```json
{
  "date": "2026-12-05",
  "sections": [
    { "id": "2026-12-05-1", "part": 5, "questions": [
      { "q": "Please ____ the attached form by Friday.", "o": ["comply", "consist", "conduct", "complete"], "a": 3,
        "topic": "vocabulary", "e": "complete a form = điền mẫu đơn; comply with, consist of, conduct a survey.",
        "vi": "Vui lòng điền vào mẫu đơn đính kèm trước thứ Sáu." }
    ]},
    { "id": "2026-12-05-2", "part": 6, "passages": [
      { "title": "E-mail: Phòng gym đóng cửa để cải tạo", "label": "E-mail",
        "paragraphs": ["To: All staff\nFrom: Laura Becker", "Workers will [1] the old treadmills. ..."],
        "questions": [ { "o": ["replace", "replaced", "replacement", "replacing"], "a": 0, "kind": "grammar", "topic": "verbform", "e": "..." } ] }
    ]},
    { "id": "2026-12-05-3", "part": 7, "passages": [
      { "title": "Tin nhắn: Dời giờ họp", "type": "single",
        "texts": [ { "label": "Text-message chain", "paragraphs": ["Daniel Ortiz (9:12 A.M.)\nHi Mei, ..."] } ],
        "questions": [ { "q": "Why will the meeting be rescheduled?", "o": ["...", "...", "...", "..."], "a": 1, "e": "..." } ] }
    ]},
    { "id": "2026-12-05-4", "part": "C", "questions": [
      { "q": "The two companies finally ____ an agreement after months of negotiations.",
        "o": ["arrived", "approached", "reached", "attended"], "a": 2, "colloc": "reach an agreement",
        "cvi": "đạt được thỏa thuận", "e": "reach an agreement = đạt được thỏa thuận; arrive cần at, attend = tham dự.",
        "vi": "Hai công ty cuối cùng đã đạt được thỏa thuận sau nhiều tháng đàm phán." }
    ]}
  ],
  "vocab": [ { "word": "renovation", "pos": "noun", "vi": "sự cải tạo", "ex": "The center will be closed for renovation." } ]
}
```

Labels allowed: E-mail, Letter, Memo, Notice, Announcement, Advertisement, Article, Review, Web page, Form,
Invoice, Schedule, Text-message chain, Online chat discussion, Press release, Instructions, Survey.
Titles are in Vietnamese ("Loại văn bản: nội dung"). The validator enforces counts, blanks, topics, answer
spread and that each vocab word appears in the texts.
