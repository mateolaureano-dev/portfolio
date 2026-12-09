---
title: "Padel Weekend"
summary: "App para torneos de pádel amateur: inscripción, fixture y resultados en vivo."
client: "Padel Weekend"
role: "Desarrollador Full Stack"
year: "2025"
stack: ["Astro", "Preact", "TypeScript", "Cloud Functions", "Zod"]
url: "https://padelweekend.web.app"
featured: false
order: 3
accent: mint
metrics:
  - { value: "2", label: "ediciones realizadas" }
  - { value: "74", label: "inscripciones" }
  - { value: "~200", label: "tests" }
---

## Contexto

Padel Weekend organiza torneos de pádel amateur. Desarrollé la aplicación completa como proyecto freelance con Tomcom Software Lab, de la idea al despliegue y soporte.

## El problema

Un torneo amateur mueve mucha información: parejas inscriptas, comprobantes de pago, armado de cruces y resultados que todos quieren ver mientras se juega. Hacerlo a mano genera errores y mensajes sin fin.

## Qué construí

- **Inscripción online** con comprobante de pago cifrado.
- **Fixture** del torneo.
- **Resultados en vivo** para jugadores y público.

## Decisiones técnicas

- **Astro + Preact:** páginas rápidas, con interactividad solo donde hace falta.
- **Zod:** los datos se validan con esquemas, tanto al recibirlos como en el servidor, con Cloud Functions.
- **Comprobantes cifrados:** el recibo de pago de cada inscripción no queda expuesto.
- **Unos 200 tests**, para poder cambiar el sistema entre ediciones sin miedo a romper algo.

## Resultado

La app ya funcionó en 2 ediciones y gestionó 74 inscripciones. Está en línea en [padelweekend.web.app](https://padelweekend.web.app).
