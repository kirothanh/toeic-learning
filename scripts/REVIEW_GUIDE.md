# Daily review story — generation guide

This file is the full brief for the scheduled task that writes **one reading text per day** for the
"🔁 Ôn từ" tab (`review.html`). The text re-uses the words the learner keeps forgetting (rated *Quên* or
*Khó* on flashcards) and words they just added to SRS from a reading. Meeting a forgotten word again in
a fresh, memorable context is the point: make every review word's meaning obvious from its sentence.
The learner is Vietnamese, TOEIC ~600 aiming for 800+.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/review/json/DATE.json` already exists, stop: that day is done.
2. Run `python3 scripts/review.py context`. It prints **today's review words** (up to 25, one JSON per line:
   `key`, `w` word, `pos`, `vi` the learner's Vietnamese meaning, `def`, `ex`, and why it is on the list),
   and the recent review stories. If it lists **fewer than 5 words, stop without changes**: no story today.
3. Write `data/review/json/DATE.json` (format below) using **every listed word, and only those**.
4. Run `python3 scripts/review.py validate data/review/json/DATE.json`. Fix every ERROR until it prints `OK`.
5. Run `python3 scripts/review.py build` (it must exit 0).
6. Re-read as an editor: each review word used in the sense given by its `vi`, natural English, the meaning
   guessable from context, fill-in answers correct, Vietnamese natural.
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
  ]
}
```
