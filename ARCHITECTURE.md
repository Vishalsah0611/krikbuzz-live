# Architecture

```mermaid
flowchart LR
  B[Browser] -->|REST| A[Express API]
  B <-->|WebSocket /ws| H[WebSocket hub]
  S[Ball simulator, 2.5 s] --> D[(MongoDB)]
  S --> H
  A --> D
  H -->|replay since seq| D
  A --> L[Groq LLM]
  S --> L
```

## Files
- `server.js`: API, WebSocket, simulator loop, predictions, chat, ask.
- `logic.js`: pure cricket rules (next ball, overs, points).
- `ai.js`: LLM call with timeout and rate-limit pause.
- `public/index.html`: the web client.

## Data model
| Collection | Main fields | Index |
|---|---|---|
| users | email, password hash, name, role | unique email |
| balls | match, seq, data, at | unique match + seq; expires after 2 days |
| predictions | userId, match, loop, innings, over, bucket, points | unique user + match + loop + innings + over |
| chat | match, name, text | none |
| commentary | pool of AI lines per outcome | id |

## Decisions and trade-offs
- **Reconnect:** live messages are queued per socket while balls after `since` are replayed, then sent without duplicates.
- **Locking:** a prediction is accepted only for an over that has not started.
- **No invented stats:** in Ask, the LLM only picks an intent; numbers come from the database.
- **Commentary:** the LLM writes a set of lines once; each ball picks one and fills in names. This saves free quota and never blocks the feed, but lines repeat and are less specific than one call per ball.
- **One process:** simple to run, but the simulator and rate limit live in memory.

## Scaling
At 100,000 fans, single-process fan-out and full-history replay break first. Next step: Redis pub/sub across instances, one simulator, and capped replay.