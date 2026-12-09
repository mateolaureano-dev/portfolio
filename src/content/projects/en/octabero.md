---
title: "Octabero"
summary: "Online store, admin panel and a point of sale that works offline."
client: "Octabero"
role: "Full Stack developer"
year: "2025"
stack: ["React", "Vite", "Firebase", "Cloud Run (Python)"]
url: "https://octabero.com"
featured: false
order: 2
accent: coral
metrics:
  - { value: "3", label: "pieces: store, panel and point of sale" }
  - { value: "2FA", label: "on the role-based panel" }
  - { value: "Offline", label: "POS with QR scanner and Bluetooth" }
---

## Context

Octabero is a business that needed to sell online and also run its physical shop. I worked on it as a freelance project with Tomcom Software Lab: requirements, proposal, design, development, deployment and support.

## The problem

Online sales and counter sales often live in separate systems. On top of that, a shop can't stop when the internet goes down, and online orders have to be trustworthy.

## What I built

Three connected pieces:

- **Online store** with server-validated orders.
- **Admin panel** with roles and two-factor authentication (2FA).
- **Point of sale** that works offline, with a QR scanner and Bluetooth printing.

## Technical decisions

- **Server-validated orders:** the client doesn't decide prices or totals; the backend verifies them.
- **Role-based panel with 2FA:** each person sees and does only what applies to them.
- **Offline POS:** the counter keeps selling even if the connection drops.
- **Stack:** React and Vite on the frontend, Firebase as the data layer and Cloud Run with Python for server logic.

## Outcome

A product in production at [octabero.com](https://octabero.com) covering store, administration and counter in a single system. The panel and point of sale are internal, so I only show the public site.
