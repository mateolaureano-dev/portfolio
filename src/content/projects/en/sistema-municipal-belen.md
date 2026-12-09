---
title: "Belén Municipal Management System"
summary: "Public site, citizen portal and internal panel for a municipality, built by a single developer."
client: "Municipality of Belén"
role: "Sole Full Stack developer"
year: "2025 – present"
stack: ["React", "TypeScript", "Firebase", "Cloud Functions", "Cloudflare", "GitHub Actions"]
featured: true
order: 1
accent: electric
metrics:
  - { value: "70+", label: "Cloud Functions" }
  - { value: "176", label: "business categories digitalized" }
  - { value: "60+", label: "test files" }
  - { value: "11", label: "custom AI subagents" }
---

## Context

The Municipality of Belén (Catamarca, Argentina) needed its own system to manage procedures and internal departments. I have built it alone, from scratch, since 2025.

## The problem

Municipal departments ran on separate processes with little digitalization. Revenue, HR and Citizen Services procedures needed to be organized, and residents needed an online channel to complete them.

## What I built

The system has three parts: a public site, a citizen portal and an internal panel for Revenue, HR and Citizen Services.

- Commercial permits digitalized (176 categories) and fee collection, with online procedures, encrypted documents, server-generated PDFs, and push and email notifications.
- Initial stage: VIP ticketing for the Cuna del Poncho Festival and stall sales with an interactive map that locks each stall in real time, plus accountability reports.

I worked in phases: requirements with each department, a backlog and specs per module, gradual delivery and staff training.

## Technical decisions

- **Security by design:** role-based access, server validation, App Check, AES-256-GCM encryption of payslips, access auditing and Cloudflare Zero Trust, with audits following OWASP.
- **Server-side logic:** over 70 Cloud Functions.
- **AI-assisted development under control:** Claude Code with 11 custom subagents (product, AppSec, pentest, QA, DevOps). Every change goes through a pull request, with 60+ test files and continuous integration on GitHub Actions.

## Outcome

A municipal system in production, built end to end by one person, with commercial procedures digitalized and fees collected online. Because it has internal parts, I don't publish screenshots of the panel, and there is no full public URL to link to.
