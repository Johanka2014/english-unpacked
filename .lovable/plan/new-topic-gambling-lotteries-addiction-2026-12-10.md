# New Topic: Gambling, Lotteries & Addiction

Adds a new lesson under **Practice → Topics**, built to match the Politics and Recycling lessons: the same hero image banner, tab layout, colours, card style and exercise types. Level: B2/C1, because the idioms in the uploaded books are advanced.

## Tabs

```text
Warm-up | Vocabulary | Reading | Grammar | Video | Tasks
```

1. **Warm-up**
   - The "Are you one of life's gamblers?" survey from Oxford Word Skills, with a Yes / No / Not sure choice for each statement
   - Discussion questions about lotteries from page 71
2. **Vocabulary: Life is a gamble**, from the Idioms Organiser, Unit 5
   - Ex 1 Literal meanings: fill the gaps from a word bank (hand, toss, odds, deals, jackpot, stake, bluff, chips)
   - Ex 2 A lousy hand: complete the dialogues with dropdown choices
   - Ex 3 The luck of the draw: fill the gaps with 10 idioms
   - Ex 4 Revision: put the verbs into the expressions
   - Risk-taking idioms from Oxford Word Skills: matching (stick your neck out, hedge your bets, call someone's bluff…) plus a gap-fill
   - Answers are checked against the book answer keys, and a wrong answer shows the correct one
3. **Reading: Ten facts about lotteries**
   - All ten facts set out as a news-style article with a lottery-balls photo
   - A task to say whether each fact came from an encyclopaedia, a business article or an addiction website, with checked answers
   - **The thrill of gambling** (Advanced Vocabulary and Structure Practice, Test 14): the passage shown as an article, with each of the 15 highlighted words as a dropdown of synonyms. The worksheet only gives choices for words 1–10, so I'll write choices for words 11–15 (temptation, vast, drives, imaginary, unbeatable) myself. There is no answer key, so I'll work out the answers, and you can check them.
   - A short modern panel on online betting, scratch cards, loot boxes in games and where to find help
4. **Grammar: should, would, could**
   - A guide with examples on a gambling theme:
     - *should* for advice and obligation
     - *would* for imagined situations ("If I won, I would…") and polite requests
     - *could* for possibility, ability and suggestions
     - *should have / would have / could have* for past regret ("I should have stopped")
   - Three graded exercises: choose the right modal, complete the gaps, and correct the mistake in a sentence
   - A link to Grammar → If and Wish
5. **Video: Lady Gaga – Poker Face**
   - The official YouTube video embedded on the page, with a "Watch on YouTube" link in case it won't play
   - Before you watch: poker words in the song (poker face, bluff, hold 'em, cards)
   - While you watch: tick which gambling words and ideas you hear or see, and put the main scenes in order. The song lyrics won't be copied onto the page, for copyright reasons.
   - After you watch: what does "poker face" mean outside poker, and discussion questions answered with should / would / could
6. **Tasks**
   - Speaking role-play: a friend who gambles too much. Students give advice using should / could.
   - Writing: a problem-solving letter to an advice column (the Writing focus on page 71). Ungraded text box with useful phrases.

A new **Gambling & Lotteries** tile sits on Practice → Topics next to Politics and Budapest, with a newly generated hero image.

## Technical details

- `src/data/gamblingData.ts`: typed exercise data and answer keys
- `src/pages/Gambling.tsx`: follows `Politics.tsx`, using its Tabs structure, shared activity components and `useActivityTracking` so scores appear on the dashboard
- `src/components/topics/GamblingModalsGuide.tsx` and `GamblingVideoActivity.tsx` for the new parts
- A protected, lazy-loaded route `/topics/gambling` in `App.tsx`, and a tile in `MembersActivities.tsx` under Topics
- Assets: a generated hero image, and the lottery-balls photo from page 71 saved as a CDN asset
- A small answer-checking test in `scripts/gambling.test.ts` for the modals and idioms keys
- Checked in the browser on desktop and phone
