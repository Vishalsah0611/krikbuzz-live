# Krikbuzz Live

Real-time cricket match centre: live scores, over predictions, fan chat and "Ask the match".

Live: https://krikbuzz-live-b7fm.onrender.com

**Stack:** Node.js, Express, ws, MongoDB, Groq LLM, plain HTML/CSS/JS.

## Test logins
| Role | Email | Password |
|---|---|---|
| Fan | judge-fan@krikbuzz.com | FanTest2026 |
| Admin | judge-admin@krikbuzz.com | AdminTest2026 |

These accounts exist only for testing.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm run dev` (Node 20.6+), then open http://localhost:3000

Do not point a local server at the production database: two simulators would write the same ball numbers.

## Test
- `npm test`: unit tests for scoring and overs.
- `BASE_URL=http://localhost:3000 npm run test:live`: API, rate limit, 50 WebSocket clients and reconnect replay.

## Feature status
| Feature | Status |
|---|---|
| M1 Auth and roles | Done |
| M2 Live feed and scoreboard | Done |
| M3 WebSocket fan-out and replay | Done; 1 s latency not measured |
| M4 Predictions and leaderboard | Done |
| M5 Chat, rate limit, moderation | Done; word list only if the LLM is unavailable |
| M6 Commentary and Ask | Partial: AI-written lines are reused per outcome and may add fielding details; Ask covers score, wickets, run rate, top scorer, top wicket taker |
| M7 Mobile UI | Basic |
| G1 Redis scaling | Not done |
| G2 Innings summary | Done |
| Bonus | Not done |

Over numbers are 1-20. Demo match id is `demo`.

## AI usage log
I used Claude (AI assistant). Claude wrote most of the code and docs.

| Step | Claude | Me |
|---|---|---|
| First version and UI redesigns | Wrote the code | Ran it, asked for design changes |
| Move from Postgres to MongoDB | Converted and tested it | Chose MongoDB, set it up |
| Deployment | Gave the steps | Set up GitHub, Atlas, Render, UptimeRobot |
| Fixes (layout, login screen, AI model and rate limit) | Wrote the fixes | Reported problems, read logs, deployed |