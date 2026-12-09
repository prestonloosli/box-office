# Box Office

A daily movie trivia game where rarer answers climb you higher up the weekend chart.

**Play it:** https://prestonloosli.github.io/box-office/

![Box Office screenshot](screenshot.png)

## How it works

You get seven prompts like "Name a Pixar movie" or "Name a horror movie sequel." You type your own answer within 25 seconds. There are no multiple-choice options.

- The more obscure your correct answer, the more points you earn, up to 100 per prompt.
- Every 7 points moves you up one spot, from #100 toward #1. A perfect 700 reaches #1.
- Wrong answers get called out and cost you time, but you can keep guessing until the clock runs out.
- Correct answers get a reveal animation. The most common answer is labeled "Most common answer," and rarer ones are labeled up to "Rarest answer."
- If you think a rejected answer should have counted, you can flag it.
- When you finish, a share button sends your chart position to friends.

## What's inside

- **Answer matching.** Answers are normalized (case, punctuation, accents, leading "the") and compared with a small edit-distance check, so "Nemo," "finding nemo" and a one-letter typo all count.
- **Prompts as data.** The questions and accepted answers live in `prompts.js`, separate from the game logic in `index.html`.
- **Timer and game state.** A 25-second countdown per prompt, with scoring and chart position updated as you play.
- **Player data in a database.** Every guess, matched or not, is logged to a Supabase (Postgres) table. Each game start and finish is logged with an anonymous per-browser ID, so I can count unique players without collecting any personal information.
- **Locked-down database access.** The browser can only insert rows. Row Level Security and an insert-only policy mean visitors cannot read or change anyone else's data. The key in `config.js` is a public, publishable key by design.
- **Improving the game from real data.** I query the guesses that did not match, then add the legitimate ones to `prompts.js`. Real players have already surfaced answers I missed, such as lesser-known horror sequels.
- **Sharing.** The share button uses the browser's Web Share API to open the native share sheet on phones, and falls back to copying the text to the clipboard on desktop.
- **Daily puzzle.** Each day the game picks 7 prompts from a growing pool. The date is turned into a number that seeds a shuffle, so everyone who plays on the same day gets the same prompts, and a new set appears the next day. The pool lives in `prompts.js`, `more-prompts.js` and `more-prompts-2.js`, and the selection logic is in `daily.js`.

## Built with

HTML, CSS and vanilla JavaScript on the front end, Supabase (Postgres) for data, and GitHub Pages for hosting. No frameworks or libraries.

## Status and roadmap

Early playtesting is under way, with 8 unique players in the first few days. Point values are still set by hand for each answer.

- [x] Log player guesses and plays to a database
- [x] Shareable result card
- [ ] Compute real rarity from collected guesses
- [x] A new set of prompts every day
- [ ] A page for reviewing and approving new answers
- [ ] Leaderboard

## Running it locally

1. Clone the repository or download the files.
2. Open `index.html` in a browser. No build step or server is needed.

## About this project

I built this while learning to code, with help from Claude, an AI assistant from Anthropic, for explanations and code review. The game idea and design choices are mine. The format of a daily game with typed answers and rarity scoring is inspired by Krillion.