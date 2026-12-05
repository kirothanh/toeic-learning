# Daily review page — generation guide

This file is the full brief for the scheduled task that writes the daily content of the "🔁 Ôn tập" tab
(`review.html`). A day can have two parts, each written only when there is material for it:

- **Story**: one reading text with the learner's hard words (5+ words in the list).
- **Drill**: 7 Part 5-style questions **for each question type** the learner got wrong in Part 5/6 since the
  last drill (1+ new mistakes). No mistakes (the learner didn't practise, or got everything right) = no drill.

The story The text re-uses the words the learner keeps forgetting (rated *Quên* or
*Khó* on flashcards) and words they just added to SRS from a reading. Meeting a forgotten word again in
a fresh, memorable context is the point: make every review word's meaning obvious from its sentence.
The learner is Vietnamese, TOEIC ~600 aiming for 800+.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/review/json/DATE.json` already exists, stop: that day is done.
2. Run `python3 scripts/review.py context`. It prints **today's review words** (up to 25, one JSON per line:
   `key`, `w` word, `pos`, `vi` the learner's Vietnamese meaning, `def`, `ex`, and why it is on the list),
   the **new Part 5/6 mistakes** (sentence, options, correct answer, what the learner chose), the suggested
   topics for the drill, the learner's accuracy per question type, and the recent days.
3. Run `python3 scripts/review.py start`. It creates `data/review/json/DATE.json` with an empty story (only
   if 5+ words) and the drill base (`cutoff` and `mistakes`, only if there are new mistakes; never edit
   those two fields). If it says there is nothing to write, stop without changes.
   Fill in the story using **every listed word, and only those**, and the drill (see "The drill" below).
4. Run `python3 scripts/review.py validate data/review/json/DATE.json`. Fix every ERROR until it prints `OK`.
5. Run `python3 scripts/review.py build` (it must exit 0).
6. Re-read as an editor: each review word used in the sense given by its `vi`, natural English, the meaning
   guessable from context, fill-in answers correct, Vietnamese natural. **Solve every drill question
   yourself as a strict test-taker** without looking at `a`: exactly one option correct, the other three
   clearly wrong, explanation matching.
7. Commit only `data/review/json/DATE.json`, `data/review/DATE.js` and `data/review/index.js` (never
   `queue.json`) with the message `Add review story DATE` and push to `main`. If the push is rejected
   because the remote moved, `git pull --rebase` and push again.

## What to write

- **One coherent text** (B1+/B2), genre: Short story, News article, Explainer, Opinion, Diary or Letter.
  Pick a genre and topic different from the last few days. A story with characters and a small plot is
  usually the most memorable; office/travel/daily-life settings suit TOEIC words well.
- **Length:** the validator asks for about 250 + 10×(number of words) to 450 + 14×(number of words) words,
  in 4–8 paragraphs. Spread the review words through the whole text; do not cram several into one sentence.
- **Mark every review word** at least once: `[[shown form|key]]`, where `key` is the word's `key` from
  `context`, copied exactly (e.g. `[[deadlines|1:2]]`, `[[resilient|st:resilient]]`, `[[meet a deadline|lk:meet a deadline]]`).
  Inflected forms are fine in the shown text. Never mark other words.
- Use the **sense of the learner's `vi`** (a word may have several meanings; the learner studied this one).

For each word in `words`:
- `key`, `w` (copied from context), `pos`
- `def`: a short English learner's definition in the style of the Cambridge Learner's Dictionary, for this
  sense (write it yourself; do not copy dictionary text)
- `vi`: the learner's Vietnamese meaning from context (you may shorten it, keep the same sense)
- `ipa`: British IPA in slashes when it is a single word (optional for phrases)

`fill`: 4–6 fill-in-the-blank items in **new sentences** (not from the text), testing the words forgotten
most (top of the list). `s` has exactly one `____`, `key` = the word tested, `a` = accepted answers (exact
form the sentence needs, plus other correct forms), `e` = short Vietnamese explanation.

## The drill (only when `start` added a `drill`)

The goal: the learner masters the Part 5 question types they keep missing (Part 6 blanks of the same kind
count too). Look at *why* each mistake happened (e.g. chose a noun where an adverb was needed, used "to V"
after "look forward to") and test exactly that trap again in new sentences.

- `questions`: exactly **7 questions for every topic in `mistakes`** (3 topics wrong = 21 questions), grouped
  by topic in the list, Part 5-style, in **new TOEIC business sentences** (never reuse a sentence from
  `mistakes`). Within a topic, vary the sub-rule and the sentence pattern, starting with the exact trap
  the learner fell for. Each: `q` with exactly one `____`, `o` = 4 options, `a` = index of the correct
  option (0-3; within each topic at most 3 of the 7 on the same letter), `topic` (one of the topics in `mistakes`:
  `wordform`, `verb`, `verbform`, `preposition`, `conjunction`, `pronoun`, `relative`, `comparison`,
  `vocabulary`), `e` = short Vietnamese explanation: the clue in the sentence, the rule, and why the
  learner's kind of wrong choice fails. Never refer to option letters (options are shuffled).
- Use only topics that appear in `mistakes`, each with exactly 7 questions (`context` lists them).
- Make the distractors the same kind of trap the learner fell for (other word forms of the same root,
  to V vs V-ing, similar prepositions…), so the drill trains the exact weakness.
- `tips`: one short rule per topic used (`topic`, `text` in Vietnamese, 20-450 characters): the rule plus
  the signal words to spot it, like a flash card. Keep it short and concrete.

## JSON format

```json
{
  "date": "2026-12-06",
  "stories": [
    {
      "id": "2026-12-06-1",
      "title": "The Deadline That Saved the Café",
      "genre": "Short story",
      "summaryVi": "Một câu tóm tắt bằng tiếng Việt.",
      "paragraphs": ["Minh had always [[met|lk:meet a deadline]] ...", "..."],
      "words": [
        { "key": "1:2", "w": "deadline", "pos": "n.", "ipa": "/ˈded.laɪn/", "def": "a time or day by which something must be done", "vi": "hạn chót" }
      ],
      "fill": [
        { "s": "We worked all weekend to meet the ____.", "key": "1:2", "a": ["deadline"], "e": "meet the deadline = kịp hạn chót." }
      ]
    }
  ],
  "drill": {
    "cutoff": 1765000000000,
    "mistakes": ["... written by `start`, do not edit ..."],
    "tips": [
      { "topic": "wordform", "text": "Trước danh từ cần tính từ; bổ nghĩa cho động từ hoặc cả câu cần trạng từ (-ly). Dấu hiệu: a/the/your + ____ + danh từ → tính từ." }
    ],
    "questions": [
      { "q": "The new software allows staff to process invoices more ____ than before.",
        "o": ["efficient", "efficiently", "efficiency", "efficiencies"], "a": 1, "topic": "wordform",
        "e": "Bổ nghĩa cho động từ process → trạng từ; more + trạng từ = so sánh hơn → efficiently." }
    ]
  }
}
```
A day without enough review words has `"stories": []`; a day without new mistakes has no `drill`.
