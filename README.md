# Letrilandia-App
App basada en el formato de aprendizaje de Letrilandia para niños de 5-6 años 🏰

App interactiva para aprender a leer con el método **Letrilandia** (el país de las letras): oír, leer, escribir y leer en voz alta, poco a poco.

## Estado del proyecto

- **Fase 0 ✅**: rama `develop`, ESLint + Prettier, CI en PRs (`ci.yml`), deploy a Pages (`deploy.yml`)
- **Fase 1 ✅**: datos separados en `src/data/` (un archivo por letra); `validateBlocks()` avisa en dev si falta algo
- **Fases 2-6 ⬜**: ver [issues del repo](https://github.com/NataliaSunTor/Letrilandia-App/issues) (prefijos `[F2]`…`[F6]`, `[V1]`)

## Bloques actuales (orden Letrilandia)

Vocales 👑 · P (panadero 🍞) · L (lechero 🥛) · M (señora de la montaña ⛰️) · S (señora 🐍)

Cada bloque: **20 niveles** en camino estilo Candy Crush (de abajo arriba):
1-5 letra y sílabas · 6-10 palabras de 2 sílabas · 11-15 palabras de 2-3 sílabas · 16-18 frases cortas · 19-20 frases largas (el 20, coronado 👑)

## Cómo añadir una letra nueva

Crear `src/data/blockX.js` con el mismo esquema y añadirlo en `src/data/index.js`.
Los 20 niveles se generan solos; ninguna línea de componentes hace falta.

## Desarrollo local

```bash
npm install
npm run dev
npm run lint
npm run format
npm run build
```

## Despliegue

Push a `main` → `deploy.yml` publica en GitHub Pages. Activar una vez: **Settings → Pages → Source → GitHub Actions**.
URL: https://nataliasuntor.github.io/Letrilandia-App/

> Audio: síntesis de voz del navegador (es-ES). Lectura en voz alta: reconocimiento de voz del navegador (requiere HTTPS y permiso de micrófono; hay validación adulta de respaldo).
