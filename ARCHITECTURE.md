# Architecture
Browser <-> Express API and ws hub <-> Postgres; LLM called from the server.
- Reconnect: live messages are queued per socket while balls after `since` are replayed, then flushed without duplicates.
- No invented stats: the LLM only picks an intent; numbers come from the database. Commentary containing digits is rejected.
- At 100,000 fans: the single process fan-out breaks first, then full-history replay. Next: Redis pub/sub across instances, capped replay snapshots.
- Limits: one instance only (simulator and rate limit live in memory). LLM quota may leave some balls with template commentary.
