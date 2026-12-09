---
title: "Octabero"
summary: "Tienda online, panel de administración y punto de venta que funciona sin conexión."
client: "Octabero"
role: "Desarrollador Full Stack"
year: "2025"
stack: ["React", "Vite", "Firebase", "Cloud Run (Python)"]
url: "https://octabero.com"
featured: false
order: 2
accent: coral
metrics:
  - { value: "3", label: "piezas: tienda, panel y punto de venta" }
  - { value: "2FA", label: "en el panel por roles" }
  - { value: "Offline", label: "punto de venta con QR y Bluetooth" }
---

## Contexto

Octabero es un negocio que necesitaba vender online y, a la vez, manejar el local físico. Lo trabajé como proyecto freelance con Tomcom Software Lab: relevamiento, propuesta, diseño, desarrollo, despliegue y soporte.

## El problema

Vender online y vender en el mostrador suelen vivir en sistemas separados. Además, el local no puede frenar cuando se cae internet, y los pedidos online deben ser confiables.

## Qué construí

Tres piezas conectadas:

- **Tienda online** con pedidos validados en el servidor.
- **Panel de administración** con roles y verificación en dos pasos (2FA).
- **Punto de venta** que funciona sin conexión, con lector de QR e impresión por Bluetooth.

## Decisiones técnicas

- **Pedidos validados en el servidor:** el cliente no decide precios ni totales; el backend los verifica.
- **Panel por roles con 2FA:** cada persona ve y hace solo lo que le corresponde.
- **POS offline:** el mostrador sigue vendiendo aunque falle la conexión.
- **Stack:** React y Vite en el frontend, Firebase como base y Cloud Run con Python para la lógica de servidor.

## Resultado

Un producto en producción en [octabero.com](https://octabero.com) que cubre tienda, administración y mostrador en un solo sistema. El panel y el punto de venta son internos, por eso solo muestro el sitio público.
