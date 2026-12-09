---
title: "Padel Weekend"
summary: "App for amateur padel tournaments: registration, fixture and live results."
client: "Padel Weekend"
role: "Full Stack developer"
year: "2025"
stack: ["Astro", "Preact", "TypeScript", "Cloud Functions", "Zod"]
url: "https://padelweekend.web.app"
featured: false
order: 3
accent: cyan
metrics:
  - { value: "2", label: "editions run" }
  - { value: "74", label: "registrations" }
  - { value: "~200", label: "tests" }
---

## Context

Padel Weekend runs amateur padel tournaments. I built the whole application as a freelance project with Tomcom Software Lab, from idea to deployment and support.

## The problem

An amateur tournament juggles a lot of information: registered pairs, payment receipts, bracket building, and results everyone wants to follow while the games happen. Doing it by hand means mistakes and endless messages.

## What I built

- **Online registration** with an encrypted payment receipt.
- **Tournament fixture.**
- **Live results** for players and spectators.

## Technical decisions

- **Astro + Preact:** fast pages, with interactivity only where it's needed.
- **Zod:** data is validated with schemas, including on the server through Cloud Functions.
- **Encrypted receipts:** each registration's payment proof is not left exposed.
- **Around 200 tests**, so the system can change between editions without fear of breaking things.

## Outcome

The app has already run 2 editions and handled 74 registrations. It's online at [padelweekend.web.app](https://padelweekend.web.app).
