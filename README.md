# Krikbuzz Live
Run: `npm install`, copy `.env.example` to `.env`, then `node --env-file=.env server.js` (Node 20.6+). Tests: `npm test`.
Deploy on an always-on Node host with Postgres; start command `npm start`.
Over numbers are 1-20.

## Not done yet
Redis (G1) and bonus features.

Contract and 50-client test against a running server: `BASE_URL=https://your-app npm run test:live`
