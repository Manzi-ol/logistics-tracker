# Logistics Tracker

> Project #88 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

A shipment tracker: create a consignment, generate a tracking code, search it, advance the status timeline and estimate delivery.

## Features

['Create a shipment with origin, destination and distance', 'Deterministic tracking code', 'Search by code', 'Status timeline from created to delivered', 'ETA based on distance', 'History persisted in localStorage']

## Stack

Next.js 14 (App Router), React 18, plain CSS. All data is local or seeded; no API key is required to run or test.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Test and build

```bash
npm test
npm run build
```

`npm test` runs the pure logic with `node --test`; no browser or server is needed.

## Layout

| File | Purpose |
|------|---------|
| `app/page.js` | Interactive page |
| `lib/logic.mjs` | Pure, tested business logic |
| `tests/logic.test.mjs` | Tests |

## How it works

`advance()` is a fixed state machine and `makeCode()` derives a short code from the route and a sequence number. `etaDays()` converts distance to a conservative delivery estimate at 400 km per day.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 5: Flagship & Portfolio-Level.
