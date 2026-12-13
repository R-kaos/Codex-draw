const fs=require('fs')
const js=require('esbuild').buildSync({entryPoints:['src/main.jsx'],bundle:true,minify:true,write:false,legalComments:'inline',define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
fs.writeFileSync('Mare.html',fs.readFileSync('base.html','utf8').replace('/*bundle*/',()=>js.replace(/<\/script/gi,'<\\/script')))
