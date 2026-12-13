const fs = require('node:fs')
const path = require('node:path')
process.chdir(__dirname)
const { outputFiles, metafile } = require('esbuild').buildSync({
  entryPoints: ['main.jsx'],
  bundle: true,
  minify: true,
  write: false,
  metafile: true,
  outdir: 'dist',
  legalComments: 'inline',
  jsx: 'automatic',
  loader: { '.woff2': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
})
const read = (p) => fs.readFileSync(p, 'utf8')
const output = (ext) => outputFiles.find((file) => file.path.endsWith(ext)).text
const modules = new Set(
  Object.keys(metafile.inputs)
    .map((f) => f.match(/^\.\.\/node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0])
    .filter(Boolean),
)
let notices =
  'React Bits · David Haz · https://github.com/DavidHDev/react-bits\n' + read('bits/LICENSE.md')
for (const dir of modules) {
  const m = JSON.parse(read(dir + '/package.json'))
  notices += '\n' + m.name + ' ' + m.version + ' ' + m.license + '\n'
  for (const name of fs.readdirSync(dir).filter((n) => /^licen[sc]e|^ofl/i.test(n)))
    notices += read(path.join(dir, name)) + '\n'
}
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Movimento · Codex-draw</title><style>${output('.css')}</style></head>
<body><div id="root"></div><noscript>Ative o JavaScript para abrir os três estudos interativos.</noscript>
<script type="text/plain" id="creditos">${notices.replace(/<\/script/gi, '<\\/script')}</script>
<script>${output('.js').replace(/<\/script/gi, '<\\/script')}</script></body></html>`
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/Movimento.html', html)
console.log('Movimento.html', Buffer.byteLength(html), 'bytes')
