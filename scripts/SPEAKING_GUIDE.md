# Daily speaking dialogues: generation guide

This file is the full brief for the scheduled task that writes **5 new dialogues every day** for the
"🗣️ Speaking" tab (`speaking.html`). The learner is Vietnamese, around TOEIC 600–800 (CEFR B1+/B2), and wants
to speak more naturally by learning **the phrases people really use** in everyday and work conversations.
The page reads the dialogues aloud with two voices and offers listening, shadowing, role-play and
Vietnamese-to-English practice.

## Steps (do them in order)

1. `DATE` is the **Vietnam date**: `TZ=Asia/Ho_Chi_Minh date +%F`. If the Vietnam time is already 22:00 or
   later, use tomorrow's date instead (`TZ=Asia/Ho_Chi_Minh date -d tomorrow +%F`): the run fired early.
   If `data/speaking/json/DATE.json` already exists, stop: that day is done.
2. Read `data/speaking/json/2026-12-04.json`. It is a complete, valid example of the format and of the quality
   expected. Do not copy its situations or lines.
3. Run `python3 scripts/speaking.py context`. It shows the situations of the last 7 days and **every phrase
   already taught**. Never reuse those as phrase keys.
4. Write `data/speaking/json/DATE.json`.
5. Run `python3 scripts/speaking.py validate data/speaking/json/DATE.json`. Fix every ERROR and run it again
   until it prints `OK`. Fix WARN lines when reasonable.
6. Run `python3 scripts/speaking.py build` (it must exit 0).
7. Re-read the 5 dialogues as an editor: does it sound like real people talking? Are the phrases used
   naturally? Is the Vietnamese translation natural? Does each question have exactly one correct answer?
8. Commit only `data/speaking/` with the message `Add daily speaking DATE` and push to `main`
   (`git push origin HEAD:main`). If the push is rejected because main moved, `git pull --rebase origin main`
   and push again.

## What to write

- **5 dialogues, 5 different `field`s.** Fields: Daily life, Socialising, Workplace, Meetings, Job interview,
  Restaurant & Food, Shopping, Travel, Health, Customer service, Housing, Phone calls, Negotiation, Education,
  Technology, Banking & Money. Prefer fields not used in the last 7 days, and vary the situation inside a field.
- **Lengths:** exactly 2 `short` (6–8 lines), 2 `medium` (12–16 lines) and 1 `long` (20–28 lines). A line is
  one turn by one speaker. Keep most turns to 1–3 sentences so they are easy to repeat aloud.
- **Level:** B1 or B2. Mix registers across the day: some casual (friends, small talk), some polite/professional.
- **Speakers:** exactly two, ids `A` and `B`, each with `name`, `role` and `gender` (`male`/`female`; the page uses
  it to pick a voice). Use varied, international names (Vietnamese names welcome).
- `setting` (English, one sentence) and `settingVi` (Vietnamese).
- Each line: `s` (`A`/`B`), `t` (English), `vi` (natural Vietnamese translation, not word-for-word).
- Natural spoken English: contractions, short answers, reactions ("Really?", "Oh, I see."), polite
  softeners. Avoid textbook-stiff lines. Plausible, safe content; no medical, legal or financial advice
  beyond common sense ("see a doctor if…").

### Phrases (`phrases`, 5–10 per dialogue)

- Mark each useful phrase in the lines with `[[shown text|key]]`, e.g. `[[I was wondering if|i was wondering if]]`.
  `key` is the lower-case base form of the phrase. Every phrase must be marked at least once.
- Choose **high-frequency, reusable** phrases (requests, offers, agreeing and disagreeing, reacting,
  apologising, buying time, ending a conversation, phrasal verbs and idioms people actually say), not rare
  idioms and not single basic words.
- For each phrase give: `key`; `phrase` (how to use it, with a pattern if needed, e.g. `Would you mind + V-ing?`);
  `vi`; `use` (Vietnamese: when and with whom to use it, and any grammar point); `register` (`informal`,
  `neutral` or `formal`); `alternatives` (0–3 phrases with the same meaning). Do not write `example`: the build
  script fills it from the lines.

### Exercises

- `mcq`: exactly 3 "What would you say?" questions: `q` describes a new situation (English); 4 options of
  which exactly one is natural and correct, and the others are clearly wrong (grammar errors, wrong phrase,
  rude or unnatural); `a` = index of the correct option; `e` = Vietnamese explanation. Vary the correct position.
- `fill`: exactly 2 items: `s` is a new sentence with one `____`; `phrase` = the key tested; `a` = accepted
  answers (only the words that go in the blank); `e` = Vietnamese explanation.

The validator enforces the structure (ids `DATE-1`…`DATE-5`, lengths, speakers, every marked key has an entry
and vice versa, no phrase key reused from earlier days or twice in one day, 3 mcq, 2 fill).
