<img src="assets/logo.png" width="200" alt="Home4D Logo" />

# Home4D Backend

API + Neon Postgres for Home4D timelines, rooms & live sessions.

Turn your living room into a 4DX theatre. This backend stores your rooms, devices, timelines, and live session state — and serves them to the Home4D app.

**Frontend:** [Ambro19/home4d-frontend](https://github.com/Ambro19/home4d-frontend)

## What it does
- **Rooms** — Save room layout, devices, and calibration
- **Devices** — Fan, Mister, Lights, Bass, Strobe
- **Timelines** — WIND / LIGHT / BASS / MIST / STROBE tracks with timestamps
- **Live Sessions** — Start / pause / stop a 4D session, sync effects in real time

## Tech
- Node.js + 【entity-Express¦canonical_name=Express】
- Neon Postgres
- JWT auth
- CORS for Expo (`http://localhost:8081`)

## Run it
```bash
npm install
npm run dev



