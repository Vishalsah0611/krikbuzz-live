# Krikbuzz Live

Real-time cricket match centre: live scores, over predictions, fan chat and "Ask the match".

Live: https://krikbuzz-live-b7fm.onrender.com

**Stack:** Node.js, Express, ws, MongoDB, Groq LLM, plain HTML/CSS/JS.

## Run
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm run dev` (Node 20.6+), then open http://localhost:3000

Do not point a local server at the production database: two simulators would write the same ball numbers.

## Test
- `npm test`: unit tests for scoring and overs.
- `BASE_URL=http://localhost:3000 npm run test:live`: API, rate limit, 50 WebSocket clients and reconnect replay.

## Notes
- Over numbers are 1-20. Demo match id is `demo`.
- The admin account is created at startup from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- Built with help from an AI assistant.

## Not done yet
- Commentary reuses AI-written lines (one LLM call) instead of one call per ball, because of the free quota.
- Redis scaling and bonus features.