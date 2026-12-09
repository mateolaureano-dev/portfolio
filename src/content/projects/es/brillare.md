---
title: "Brillare"
summary: "Sitio con SEO local y un agente de IA en WhatsApp que responde consultas y capta clientes."
client: "Brillare"
role: "Desarrollador Full Stack"
year: "2025"
stack: ["Astro", "Python", "Gemini", "Twilio", "Vue 3"]
url: "https://brillare.com.ar"
featured: false
order: 5
accent: periwinkle
metrics:
  - { value: "1", label: "agente de IA en WhatsApp" }
  - { value: "2", label: "piezas: landing SEO local y panel de gestión" }
cover: ../../../assets/projects/brillare.png
coverAlt: "Captura de la home de brillare.com.ar"
---

## Contexto

Brillare es un negocio local que necesitaba ser encontrado en internet y atender consultas sin perderlas. Lo desarrollé como proyecto freelance con Tomcom Software Lab, de punta a punta.

## El problema

Para un negocio chico, cada consulta que no se responde a tiempo es un cliente perdido. Y no alcanza con tener un sitio: tiene que aparecer en las búsquedas locales y llevar al contacto.

## Qué construí

- **Landing con SEO local**, pensada para que la encuentren y para llevar a la consulta.
- **Agente de IA en WhatsApp** que responde consultas.
- **Captura de leads:** los contactos que llegan al agente se guardan en un panel de gestión (hecho con Vue 3).

## Decisiones técnicas

- **Astro** para un sitio rápido y optimizable para SEO.
- **Gemini API** como modelo del agente y **Twilio** como canal de WhatsApp.
- **Python** para la lógica del agente.
- **Contexto del negocio bien definido:** el agente responde con la información del negocio, aplicando context engineering.
- **Panel de gestión** para que el negocio vea y haga seguimiento de sus contactos.

## Resultado

Un producto en producción en [brillare.com.ar](https://brillare.com.ar) que combina una web orientada a búsquedas locales con un agente que atiende en WhatsApp y registra leads. No tengo cifras de conversión verificadas para publicar, así que acá cuento lo construido y funcionando.
