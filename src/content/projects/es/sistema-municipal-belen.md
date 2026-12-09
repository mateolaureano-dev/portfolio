---
title: "Sistema de Gestión Municipal de Belén"
summary: "Sitio público, portal ciudadano y panel interno para una municipalidad, desarrollado por una sola persona."
client: "Municipalidad de Belén"
role: "Desarrollador Full Stack único"
year: "2025 – hoy"
stack: ["React", "TypeScript", "Firebase", "Cloud Functions", "Cloudflare", "GitHub Actions"]
featured: true
order: 1
accent: electric
metrics:
  - { value: "70+", label: "Cloud Functions" }
  - { value: "176", label: "rubros digitalizados" }
  - { value: "60+", label: "archivos de tests" }
  - { value: "11", label: "subagentes de IA propios" }
---

## Contexto

La Municipalidad de Belén (Catamarca) necesitaba un sistema propio para gestionar trámites y áreas internas. Lo desarrollé yo solo, desde cero, desde 2025.

## El problema

Las áreas municipales trabajaban con procesos separados y poca digitalización. Había que ordenar trámites de Rentas, Recursos Humanos y Atención Ciudadana, y darle al vecino un canal online para resolverlos.

## Qué construí

El sistema tiene tres partes: un sitio público, un portal ciudadano y un panel interno para Rentas, RR.HH. y Atención Ciudadana.

- Habilitaciones comerciales digitalizadas (176 rubros) y cobro de tasas, con trámite online, documentos cifrados, PDFs generados en servidor y notificaciones push y por email.
- Etapa inicial: boletería VIP para el Festival Cuna del Poncho y venta de puestos con un croquis interactivo que bloquea cada puesto en tiempo real, más informes de rendición.

Trabajé por etapas: relevamiento con cada área, backlog y especificaciones por módulo, entregas graduales y capacitación al personal.

## Decisiones técnicas

- **Seguridad por diseño:** acceso por roles, validación en servidor, App Check, cifrado AES-256-GCM de recibos de sueldo, auditoría de accesos y Cloudflare Zero Trust, con auditorías según OWASP.
- **Lógica en el servidor:** más de 70 Cloud Functions.
- **Desarrollo asistido por IA con control:** Claude Code con 11 subagentes propios (producto, AppSec, pentest, QA, DevOps). Todo cambio entra por pull request, con más de 60 archivos de tests e integración continua en GitHub Actions.

## Resultado

Un sistema municipal en producción, construido de punta a punta por una sola persona, con trámites comerciales digitalizados y cobro de tasas online. Por tratarse de un sistema con partes internas, no publico capturas del panel; el sitio completo no tiene URL pública para mostrar.
