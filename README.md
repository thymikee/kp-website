# Kazimierz Pierzchała personal website ![Travis](https://img.shields.io/travis/thymikee/kp-website.svg)

A simple [landing page](https://ubezpieczenia-kolbuszowa.pl/) for my father created with [Chisel generator](https://github.com/xfiveco/generator-chisel).

Design & artwork by [Bartłomiej Pierzchała](behance.net/pierzchala).

## Local preview

With Node.js 22 or newer, run these commands from the repository root.

```sh
npm ci --prefix local
npm run build --prefix local
npm run serve --prefix local
```

Open http://127.0.0.1:4173 and rerun the build after editing files in `src/`.
The local build renders the six public pages into `dist/` with analytics disabled.
It runs independently of the original Gulp deployment pipeline.

For GitHub Pages, run `npm run build --prefix local -- --production`.
Publish the contents of `dist/production/` to `gh-pages`, preserving its `CNAME`.
