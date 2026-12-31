# AI code Academy web site

Astro project for [AIcodeAcademy](https://aicode.academy)

[Repository](https://github.com/AlbertoBasalo/aicode-academy)

El blog y los cursos se publican en [albertobasalo.com](https://albertobasalo.com). Este sitio mantiene redirecciones 301 en `public/_redirects` desde `/blog/...` y `/cursos/...`.

## Desarrollo y publicación

- Instala las dependencias con `bun install --frozen-lockfile`.
- Compila en local, si lo necesitas, con `bun run build`.
- Sube cambios a `master`. Cloudflare Pages compila y genera una vista previa.
- Comprueba que la vista previa corresponde al commit de `master` que quieres publicar.
- Ejecuta `git fetch origin` y comprueba que tu `master` local coincide con el commit aprobado. Ejecuta `bun run release` para promoverlo a `production` sin forzar.
- Cloudflare Pages compila en producción al subir cambios a `production`. Usa `bun install --frozen-lockfile && bun run build` y publica `dist/`.
- No guardes `dist/` en Git. Mantén las redirecciones en `public/_redirects`.

---

**Author** · [X-Twitter](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/)  
**Blog** · [albertobasalo.com/blog](https://albertobasalo.com/blog/)  
**Cursos** · [albertobasalo.com/cursos](https://albertobasalo.com/cursos/)  
**Repository** · [GitHub / AIDDbot](https://github.com/AIDDbot/AIDDbot)

