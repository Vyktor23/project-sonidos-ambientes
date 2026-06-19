# ClariSounds

App web para mezclar sonidos ambientales largos y concentrarte en tu día a día.

## Características

- **8 categorías** simples (sin variantes visibles)
- Pistas **largas** (hasta ~5 min) que rotan automáticamente al terminar
- Transición suave (crossfade) entre pistas de la misma categoría
- Mezcla de varias categorías a la vez
- Volumen individual y general
- Pomodoro integrado (25 / 5 / 15 min)
- Modo claro / oscuro

## Categorías

Lluvia · Bosque · Océano · Fogata · Viento · Noche · Café · Ruido

Cada categoría incluye varias pistas internas de larga duración. Al pulsar play, empieza una al azar; cuando termina, continúa con otra similar sin bucle repetitivo.

## Stack

- Vue 3 + TypeScript · Vite 6 · Tailwind CSS 3 · Lucide Vue
- Web Audio API (ruidos sintéticos)

## Instalación

```bash
npm install
npm run dev
```

## Audio

Pistas de [Mixkit](https://mixkit.co/free-sound-effects/) (licencia gratuita). Incluidas en `public/sounds/mixkit/`.

## Deploy

- Build: `npm run build`
- Output: `dist`
