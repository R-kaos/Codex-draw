const fs=require('fs'),path=require('path')
const pkg=JSON.parse(fs.readFileSync('package-lock.json'))
let text='Bibliotecas utilizadas no build. Consulte as condições dos autores antes de redistribuir.\n'
for(const dir of Object.keys(pkg.packages)){
 if(!dir||!fs.existsSync(dir)||dir.includes('esbuild'))continue
 let meta=JSON.parse(fs.readFileSync(dir+'/package.json'))
 text+='\n\n'+dir+' '+meta.version+' '+JSON.stringify(meta.license)+'\n'
 for(const file of fs.readdirSync(dir).filter(f=>/^licen[sc]e/i.test(f)))if(fs.statSync(path.join(dir,file)).isFile())text+=fs.readFileSync(path.join(dir,file),'utf8')
}
fs.writeFileSync('LICENCAS.txt',text)
