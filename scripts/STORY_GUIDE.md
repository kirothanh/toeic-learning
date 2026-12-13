# Daily reading stories — generation guide

This file is the full brief for the scheduled task that writes **1 new reading story** every Monday, Wednesday and Friday for the
"📰 Đọc mở rộng" tab (`stories.html`). The learner is Vietnamese, around TOEIC 600–800 (CEFR B1+/B2), and
wants to read widely beyond TOEIC and grow vocabulary that lasts.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/stories/json/DATE.json` already exists, stop: that day is done.
2. Run `python3 scripts/stories.py context`. It prints the fields used in the last 7 days and **every word
   already taught**. Never reuse those words.
3. Write `data/stories/json/DATE.json` following the format below (stories, vocab, questions).
   Then, for each story, run `python3 scripts/stories.py candidates data/stories/json/DATE.json` and write
   the story's `extra` glossary (see "Extra glossary" below) from that list.
4. Run `python3 scripts/stories.py validate data/stories/json/DATE.json`. Fix every ERROR and run it again
   until it prints `OK`. Treat WARN lines as things to fix when reasonable.
5. Run `python3 scripts/stories.py build` (it must exit 0).
6. Re-read the story once as an editor: facts correct, answers correct, Vietnamese natural.
7. Commit only `data/stories/` with the message `Add daily stories DATE` and push to `main`.
   If the push is rejected because the remote moved, `git pull --rebase` and push again.

## What to write

- **1 story per set** (sets are written on Monday, Wednesday and Friday; days before 2026-12-14 had 3–5).
- **Field:** one of Science, Technology, History, Psychology, Health, Environment, Economics, Culture & Arts,
  Travel & Geography, Sports, Education, Space, Food, Biography, Society. It **must not** be a field used in the
  previous set, and should preferably not appear in the last 7 sets (see `context`).
- **Genre:** Short story, News article, Explainer, Opinion or Biography. Rotate: avoid the genre of the previous set.
- **Level:** **B2** on Monday and Wednesday, **C1** on Friday (the weekly "challenge" story).
- **Length:** 350–550 words each, in 4–7 paragraphs. Engaging, specific, with a clear point; avoid
  generic textbook tone. Real facts must be accurate; fiction must be clearly a story (named characters,
  a plot). Do not invent fake statistics or quotes from real people.
- Keep topics safe and broadly interesting (no graphic violence, politics-as-opinion, medical advice).

### New words (8–12 per story)

- Choose useful **B2–C1** words (C1 story may include C2) a TOEIC-600 learner probably doesn't know yet:
  not basic words like *important, decide, problem*. Include a mix of verbs, nouns, adjectives, adverbs,
  and sometimes a phrasal verb or collocation.
- Mark every new word in the text with `[[...]]`. If the text uses an inflected form, give the
  dictionary form after a bar: `[[dwindled|dwindle]]`. Each vocab word must be marked at least once.
- For each word give:
  - `word`: dictionary form (lower case unless it's a proper noun)
  - `ipa`: British IPA in slashes, Cambridge style with syllable dots, e.g. `/rɪˈzɪl.i.ənt/`
  - `pos`: noun, verb, adjective, adverb, phrasal verb, idiom, phrase, preposition or conjunction
  - `cefr`: B1, B2, C1 or C2
  - `def`: an English learner's definition **in the style of the Cambridge Learner's Dictionary**: one short
    sentence or phrase, simple defining words, matching the meaning used in the story. Write it yourself;
    do not copy dictionary text verbatim.
  - `vi`: natural Vietnamese meaning for this context (short, 1–6 words; add a second sense with `;` only if useful)
  - `synonyms`: 0–3 **common** synonyms that really fit this sense (empty list if none fit well)
  - `example`: the sentence from the story containing the word (plain text, no brackets)

### Extra glossary (`extra`, 15–60 entries per story)

The learner can tap **any** word in the story. Bold words use `vocab`; every other word the learner might
not know must be in `extra`, so the meaning shown fits the story. Words missing from `extra` fall back to a
generic English-only online dictionary, so be generous.

- `stories.py candidates FILE` lists, per story, the words that are not basic and not bold. From that list,
  include **every word of level B1 or above** (also B1 words a TOEIC-600 learner may not know well, e.g.
  *crowd, cope, reward, schedule*). Skip proper names (people, places) and very basic words.
- One entry per dictionary word. `forms` = every lower-case form of it that appears in the text
  (e.g. `["sew", "sewing"]`, `["athletes", "athlete"]`). A form may belong to only one entry and must not be
  a bold word. Possessive `'s` is ignored, so `stranger's` is covered by `stranger`.
- Same fields and style as `vocab` (`word`, `ipa`, `pos`, `cefr`, Cambridge-style `def`, `vi`, 0–4 `synonyms`)
  but **no** `example` (the app takes the sentence from the text). The `def` and `vi` must match the sense
  used in this story (e.g. *flat* = "căn hộ", *rise* (bread) = "nở").
- Quality matters as much as for bold words: correct IPA, natural Vietnamese, no copied dictionary text.

### Questions

- `mcq`: exactly 4 multiple-choice questions, 4 options each, `a` = index of the correct option (0–3).
  Cover: main idea, a detail, an inference, and word meaning in context. Wrong options must be plausible.
  Vary the correct letter. `e` = short explanation **in Vietnamese** citing the text.
- `fill`: exactly 4 fill-in-the-blank items that test this story's new words **in a new sentence**
  (not copied from the story). `s` contains exactly one `____`. `word` = the vocab word tested.
  `a` = accepted answers (the exact form the sentence needs, plus other correct forms if any).
  `e` = short Vietnamese explanation of why the word fits.

## JSON format

```json
{
  "date": "2026-12-04",
  "stories": [
    {
      "id": "2026-12-04-1",
      "title": "The Town That Refused to Disappear",
      "field": "Society",
      "genre": "Short story",
      "level": "B2",
      "summaryVi": "Một câu tóm tắt nội dung bằng tiếng Việt.",
      "paragraphs": [
        "First paragraph with a [[resilient]] community whose numbers had [[dwindled|dwindle]] ...",
        "Second paragraph ..."
      ],
      "vocab": [
        {
          "word": "resilient",
          "ipa": "/rɪˈzɪl.i.ənt/",
          "pos": "adjective",
          "cefr": "C1",
          "def": "able to quickly return to a previous good condition after problems",
          "vi": "kiên cường, mau phục hồi",
          "synonyms": ["tough", "strong", "adaptable"],
          "example": "First paragraph with a resilient community ..."
        }
      ],
      "extra": [
        { "word": "community", "forms": ["community", "communities"], "ipa": "/kəˈmjuː.nə.ti/", "pos": "noun",
          "cefr": "B1", "def": "the people living in one particular area", "vi": "cộng đồng", "synonyms": [] }
      ],
      "mcq": [
        { "q": "What is the main idea of the story?", "o": ["...", "...", "...", "..."], "a": 2, "e": "Giải thích bằng tiếng Việt." }
      ],
      "fill": [
        { "s": "Children are often more ____ than adults expect.", "word": "resilient", "a": ["resilient"], "e": "resilient = kiên cường; cần tính từ sau 'more'." }
      ]
    }
  ]
}
```

The validator enforces the structure (1 story, id `DATE-1`, level B2 on Mon/Wed and C1 on Fri, field different from the previous set, word counts, 8–12 vocab, every
marked word has an entry and vice versa, no word reused from earlier days, 15–100 `extra` entries whose
forms all appear in the text, 4 mcq, 4 fill).
