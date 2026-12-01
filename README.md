# mrhemba.github.io

Portafolio de Anthony Hemba (H&G Systems): https://mrhemba.github.io/ (español) y https://mrhemba.github.io/en/ (inglés).

## Cómo está organizado

- `astro/`: código fuente del portafolio, hecho con [Astro](https://astro.build).
  - `astro/src/i18n.js`: todos los textos en español e inglés, los proyectos y el stack. Para cambiar contenido, normalmente solo se edita este archivo.
  - `astro/src/components/Portfolio.astro`: la estructura y los estilos de la página.
  - `astro/public/img/`: imágenes de los proyectos.
- En la raíz están los archivos compilados que publica GitHub Pages (`index.html`, `en/`, `_astro/`, `img/`). No se editan a mano.
- `jamzu/` y `app-ads.txt` son de la app Jamzu (política de privacidad y anuncios). No borrarlos.

## Actualizar el sitio

```bash
cd astro
npm install        # solo la primera vez
npm run dev        # vista previa en http://localhost:4321
npm run deploy     # compila y copia el sitio a la raíz del repo
cd ..
git add -A && git commit -m "Actualizar portafolio" && git push
```
