# Letrilandia-App
App basada en el formato de aprendizaje de Letrilandia para niños de 5-6 años 🏰

App interactiva para aprender a leer con el método **Letrilandia** (el país de las letras): oír, leer y practicar la lectura en voz alta, poco a poco.

## Roadmap por fases

| Fase | Estado | Contenido | Issues |
|---|---|---|---|
| F0 Setup | ✅ | rama `develop`, ESLint + Prettier, CI (`ci.yml`), deploy (`deploy.yml`) | #2, #3 |
| F1 Datos | ✅ | `src/data/` (un archivo por letra) + `validateBlocks()` | #10, #18, #19 |
| F2 Libs | ✅ | `lib/speech.js`, `lib/storage.js`, `lib/feedback.js`, `engine/options.js` | #5, #9, #26 |
| F3 Pantallas/UI | ✅ | `src/screens/`, `src/exercises/`, `src/ui/`, registro de ejercicios | #4, #8, #15, #24 |
| F4 Motor | ✅ | `LEVEL_PLAN`: 20 niveles como tabla de recetas (PR #29) | #6 |
| F5 Extras | ✅ | `config.js`, sílabas inversas (`listeninv`), bloques N/Ñ/T/D (PR #30) | #13, #14, #16, #20, #21, #23 |
| F6 App completa | ✅ | PWA instalable, multi-perfil, estadísticas para padres, repaso global (PR #36) | #11, #12, #17, #22 |
| Contenido | ✅ | palabras y frases reales de Natalia, con regla "solo letras ya vistas" (LL aparte) | PR #31, #32, #33 |
| V1 Pública | ⬜ | CI verde con `package-lock.json` (#28) y deploy verificado en Pages (#7); roadmap en README (#25 ✅) | #7, #25, #28 |

Lista completa: [issues del repo](https://github.com/NataliaSunTor/Letrilandia-App/issues)

## Bloques actuales (orden Letrilandia)

Vocales 👑 · P 🍞 · L 🥛 · M ⛰️ · S 🐍 · N 👃 · Ñ 🐭 · T 🎩 · D 👉

Regla de contenido: en cada bloque **solo letras ya vistas** (la LL es letra aparte) y **si una sílaba no tiene palabra, no se pone** (se filtra sola en `data/index.js`; p. ej. ÑI no existe). `validateBlocks()` lo comprueba en dev.

Cada bloque: **20 niveles** en camino estilo Candy Crush (de arriba abajo; la meta, la gran frase, queda abajo del todo 🏁):
1-5 letra y sílabas · 6-10 palabras de 2 sílabas · 11-15 palabras de 2-3 sílabas · 16-18 frases cortas · 19-20 frases largas (el 20, coronado 👑)

## Funciones

- **Multi-perfil** 👤: en el **primer uso se pide el nombre del niño** y se crea su perfil; después, el selector de la pantalla de inicio permite cambiar de niño y el botón ➕ añadir más compañeros. Cada perfil guarda su progreso y sus estadísticas en localStorage, **por dispositivo** (la IP no sirve como usuario: se comparte y cambia). Para sincronizar entre dispositivos haría falta un backend, de momento cada tablet/móvil tiene sus propios niños.
- **Repaso global** 🎲: examen aleatorio mezclando las letras ya desbloqueadas
- **Para adultos** 📊: estadísticas de intentos fallidos por bloque y tipo de ejercicio
- **PWA** 📱: manifest + service worker; instalable en la tablet desde el navegador. La app se llama solo **Letrilandia** (sin "de Gabi"): cada niño pone su nombre al entrar. El service worker usa caché v2 y páginas "network-first": si el enlace parece viejo, es caché del navegador (recarga forzada o ventana privada).
- **🔊 Oír todo**: todos los enunciados tienen botón para escucharlos y repetir cuantas veces se quiera.
- **📢 Leer en voz alta**: la palabra/frase **nunca se oye**; se lee en la pantalla y el móvil valida **palabra por palabra** (cada palabra dicha bien se marca en verde).
- **🚫 Sin actividades de dibujar ni escribir** (#58): se han eliminado `trace` («Dibuja con el dedo») y `build` («Escribe la palabra») de todos los niveles.
- **🏁 Nivel 20**: nivel final largo que mezcla los ejercicios restantes y acaba con la gran frase.
- **🚫 Sin dibujos** (#51): los ejercicios no muestran pictogramas, **excepto** "leer la palabra → tocar el dibujo" (`read`), que sí los mantiene. El resto se oye y se lee, no se adivina por la imagen.
- **🔁 Límite de 3 fallos por nivel** (#50): se muestran **3 corazones** que desaparecen con cada fallo y un contador `Fallos: 0/3`. Al tercer fallo aparece el mensaje visible **«Han habido 3 fallos»**, se avisa por voz y, unos segundos después, **se sale del nivel** (vuelve al mapa de niveles).

## Cómo añadir una letra nueva

Crear `src/data/blockX.js` con el mismo esquema y añadirlo en `src/data/index.js`.
Los 20 niveles se generan solos; ninguna línea de componentes hace falta.

## Desarrollo local

```bash
npm install
npm run dev
npm run lint
npm test        # tests del motor, datos y perfiles (node --test, sin dependencias)
npm run build
```

`npm run format` / `format:fix` (Prettier) es para uso local; el check de formato no está en la CI.

## Despliegue

Push a `main` → `deploy.yml` publica en GitHub Pages. Activar una vez: **Settings → Pages → Source → GitHub Actions**.
URL: https://nataliasuntor.github.io/Letrilandia-App/

> Audio: síntesis de voz del navegador (es-ES). Lectura en voz alta: reconocimiento de voz del navegador (requiere HTTPS y permiso de micrófono; hay validación adulta de respaldo).
