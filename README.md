# Box Office

A daily movie trivia game where rarer answers climb you higher up the weekend chart.

**Play it:** https://prestonloosli.github.io/box-office/

![Box Office screenshot](screenshot.png)

## How it works

Every day there is a new puzzle of seven prompts like "Name a Pixar movie," "Name a Christopher Nolan movie" or "Name one of the 60 highest-grossing movies ever." You type your own answer within 25 seconds. There are no multiple-choice options, and everyone gets the same seven prompts on the same day.

Every accepted answer lands in one of five tiers. Each tier pays a fixed number of points, and the rarer your answer, the more it pays:

| Tier | Points |
|---|---|
| Extra | 10 |
| Supporting Cast | 30 |
| Scene Stealer | 60 |
| Cult Classic | 85 |
| One in a Reel | 100 |

- Each prompt has exactly one One in a Reel answer, so a perfect 700 is possible but very hard.
- Every 7 points moves you up one spot on the chart, from #100 toward #1. A perfect 700 reaches #1.
- After the last prompt you can share your result with the Share my result button.

## What's inside

- **A daily puzzle.** The game keeps a pool of 63 prompts. A date-seeded shuffle picks seven of them each day, so everyone gets the same puzzle on the same date with no server needed.
- **Large answer lists.** The prompts hold roughly 6,000 accepted answers (about 4,500 of them from the newest 42 prompts), checked against sources such as Wikipedia. Titles, alternate titles, common nicknames and numbered variants are accepted.
- **Answer matching.** Answers are normalized (case, punctuation, accents, leading "the") and compared with a small edit-distance check, so "Nemo," "finding nemo" and a one-letter typo all count. A guard stops a bare title from matching its numbered sequels.
- **Prompts as data.** The questions and accepted answers live in `prompts.js` and the `more-prompts*.js` files, separate from the game logic in `index.html`.
- **Gameplay logging.** Guesses and anonymous play events (game started, game finished, score) are saved to a Supabase Postgres database. This lets me find valid answers the game missed. Players are identified only by a random ID stored in their own browser, with no accounts or personal data.
- **Share button.** Uses the Web Share API on phones, with a copy-to-clipboard fallback.

## Built with

HTML, CSS and vanilla JavaScript, with no frameworks. Supabase (Postgres) for logging, with row-level security so the public key can only insert. Hosted on GitHub Pages.

## Status and roadmap

- [x] Store player answers in a database
- [x] A new set of prompts every day
- [x] Shareable result card
- [x] Krillion-style fixed tiers
- [ ] Compute real rarity from player data and blend it into the tier points
- [ ] Leaderboard
- [ ] Spam protection and a custom domain

Point values are currently set by hand: each answer's tier is my estimate of how well known it is. Real player data will replace that once enough people have played.

## Running it locally

1. Clone the repository or download the files.
2. Open `index.html` in a browser. No build step or server is needed.

## About this project

I built this while learning to code, with help from Claude, an AI assistant from Anthropic, for explanations, code review and building the verified answer lists. The game idea and design choices are mine. The format of a daily game with typed answers and rarity scoring is inspired by Krillion.