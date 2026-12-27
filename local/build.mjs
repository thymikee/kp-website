import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import * as sass from 'sass';
import Twig from 'twig';

process.chdir(import.meta.dirname + '/..');
const production = process.argv.includes('--production');
const output = production ? 'dist/production' : 'dist';
mkdirSync(output + '/styles', { recursive: true });
for (const file of ['assets', 'robots.txt', 'sitemap.xml']) {
  cpSync('src/' + file, output + '/' + file, { recursive: true });
}

const styles = readFileSync('src/styles/main.scss', 'utf8').replace(
  /@import '([\w-]+)\/\*';/g,
  (_, dir) => readdirSync('src/styles/' + dir).filter(name => name.endsWith('.scss'))
    .sort().map(name => `@import '${dir}/${name}';`).join('\n')
);
const { css } = sass.compileString(styles, {
  style: production ? 'compressed' : 'expanded',
  loadPaths: ['src/styles', 'local/node_modules'],
  silenceDeprecations: ['elseif', 'import', 'global-builtin', 'slash-div', 'color-functions'],
});
writeFileSync(output + '/styles/main.css', css);
await build({ absWorkingDir: process.cwd(), entryPoints: ['src/scripts/app.js'], bundle: true, minify: production, outfile: output + '/scripts/bundle.js' });

Twig.extendFunction('assetPath', path => path);
for (const name of readdirSync('src/templates')) {
  if (!/^(index|ubezpieczenia-.*)\.twig$/.test(name)) continue;
  const page = Twig.twig({ path: 'src/templates/' + name, async: false, rethrow: true });
  writeFileSync(output + '/' + name.replace('.twig', '.html'), page.render({ __DEV__: !production }));
}
