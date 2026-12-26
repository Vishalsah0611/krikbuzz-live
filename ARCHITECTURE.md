# Architecture

Browser <-> Express API and WebSocket hub <-> MongoDB. The LLM is called only from the server.

## Files
- `server.js`: API, WebSocket, simulator loop, predictions, chat, ask.
- `logic.js`: pure cricket rules (next ball, overs, points).
- `ai.js`: LLM call with timeout and rate-limit pause.
- `public/index.html`: the web client.

## Data
`users`, `balls` (unique match + seq, deleted after 2 days), `predictions` (unique per user and over), `chat`.

## Decisions
- **Reconnect:** live messages are queued per socket while balls after `since` are replayed, then sent without duplicates.
- **Locking:** a prediction is accepted only for an over that has not started.
- **No invented stats:** the LLM only picks an intent; numbers come from the database. Commentary containing digits is rejected.
- **Commentary:** the LLM writes a set of lines per outcome once; they are stored, and each ball picks one and fills in the names. It never blocks the feed.
- **Moderation:** a word list first, then the LLM. If the LLM is unavailable, only the word list applies.

## Limits
- One instance only: the simulator, rate limit and commentary cache live in memory.
- At 100,000 fans, single-process fan-out and full-history replay break first. Next step: Redis pub/sub and capped replay.