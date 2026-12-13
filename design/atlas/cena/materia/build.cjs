const fs = require('fs')
process.chdir(__dirname)
const read = (p) => fs.readFileSync(p, 'utf8')
const fonts = ['dm-sans', 'fraunces']
  .map((n, i) => {
    const dir = '../node_modules/@fontsource-variable/' + n
    return (
      '/*' +
      read(dir + '/LICENSE') +
      '*/@font-face{font-family:' +
      (i ? 'Fraunces' : 'DM') +
      ';font-weight:100 900;src:url(data:font/woff2;base64,' +
      fs
        .readFileSync(dir + '/files/' + n + '-latin-wght-normal.woff2')
        .toString('base64') +
      ')}'
    )
  })
  .join('')
const js = require('esbuild').buildSync({
  entryPoints: ['main.js'],
  bundle: true,
  write: false,
  minify: true,
  legalComments: 'inline',
  target: 'es2020',
}).outputFiles[0].text
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync(
  'dist/Materia.html',
  read('base.html')
    .replace('/*css*/', () => fonts + read('estudio.css'))
    .replace('/*js*/', () => js.replace(/<\/script/gi, '<\\/script'))
    .replace('/*notice*/', () => read('../node_modules/three/LICENSE')),
)
