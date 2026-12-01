// Copia el sitio compilado (dist/) a la raíz del repositorio, que es lo que publica GitHub Pages.
// No toca jamzu/, app-ads.txt, README.md, astro/ ni .git.
import { cpSync, rmSync, existsSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
const root = resolve('..');
const keep = new Set(['.git', 'astro', 'jamzu', 'app-ads.txt', 'README.md', '.github', '.gitignore', '.nojekyll']);

if (!existsSync(dist)) throw new Error('No existe dist/. Ejecuta primero: npm run build');

// Borra lo que generó la publicación anterior.
for (const name of readdirSync(root)) {
  if (!keep.has(name)) rmSync(join(root, name), { recursive: true, force: true });
}

for (const name of readdirSync(dist)) {
  if (keep.has(name)) throw new Error(`dist/ contiene "${name}", que choca con un archivo protegido`);
  cpSync(join(dist, name), join(root, name), { recursive: true });
}

// Sin esto GitHub Pages ignora la carpeta _astro/
writeFileSync(join(root, '.nojekyll'), '');
console.log('Sitio copiado a la raíz del repo. Ahora: git add -A && git commit && git push');
