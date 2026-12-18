# Contribuir a Letrilandia-App

Reglas escritas de cómo se contribuye: cómo se relacionan issues, ramas y PRs, qué hay que comprobar antes de mergear y quién revisa.

## Flujo de trabajo

1. Cada cambio empieza en un **issue** (objetivo + definición de "hecho cuando").
2. Se crea una **rama desde `develop`** con el trabajo.
3. Se abre una **PR a `develop`** que referencia el issue (p. ej. `Resuelve #46`).
4. Se mergea a `develop` solo cuando los tests pasan en local y la CI queda en verde.
5. De vez en cuando se **sincroniza `develop` → `main`** (ver "Ramas"); `main` es la rama desplegada.
6. Al mergear, se **cierra el issue** con un comentario resumen y `state_reason: completed`.

## Ramas

- `main`: producción. Solo código probado. El push a `main` despliega en GitHub Pages (`.github/workflows/deploy.yml`).
- `develop`: rama de trabajo diario. Toda PR de funcionalidad va primero aquí.
- Ramas de trabajo: `feature/<tema>`, `fix/<tema>`, `docs/<tema>` (p. ej. `docs/contributing`) o `mods` para cambios de experiencia propuestos por Natalia.
- Sincronización `develop` → `main`: como `main` tiene commits propios (alta inicial, `package-lock.json`), a veces no se puede PR directa; se crea `feature/sync-main-<tema>` desde `main`, se copian los ficheros cambiados y se mergea con squash.
- No se commitea nunca directamente en `main` ni en `develop`: todo va por PR.

## Commits

- Mensajes en español, estilo conventional cuando encaje: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:` + descripción corta.
- Un commit = un cambio lógico.
- Al subir ficheros con la API de GitHub, se verifica siempre releyéndolos del remoto y comparándolos byte a byte con la copia local.

## Antes de mergear

Comprobar en local antes de mergear una PR a `develop`:

```bash
npm install
npm run lint     # eslint
npm test         # node --test: tests de datos, motor, storage y stats
npm run build    # vite build
```

Y en GitHub: la run de **CI** del push a `develop` debe quedar en verde (`npm ci && npm run lint && npm test && npm run build`). **No si mergea con la CI en rojo.**

Nota: el check de Prettier (`npm run format`) no está en la CI; se puede lanzar en local con `npm run format:fix` cuando se tenga ordenador.

## Review y merge

- Review: cualquier compañero puede revisar la PR; Natalia valida la experiencia de los niños (legibilidad, audio, dificultad).
- Merge siempre con **squash** (un solo commit en `develop`).
- Tras el merge: borrar la rama de feature y cerrar el issue asociado con comentario + `state_reason: completed`.
- Si el cambio afecta a producción, abrir la PR de sincronización a `main` y comprobar que el **deploy** de Pages queda en verde.

## Entornos

- **Desarrollo local**: `npm install` y `npm run dev` (http://localhost:5173); también `npm test`, `npm run lint`, `npm run build`.
- **Producción**: push a `main` → `deploy.yml` → GitHub Pages en https://nataliasuntor.github.io/Letrilandia-App/ . La app es una PWA instalable (manifest + service worker con caché versionada y páginas "network-first").
- **Sin backend**: perfiles, progreso y estadísticas se guardan en localStorage del dispositivo (un perfil por niño, con su nombre al entrar).
