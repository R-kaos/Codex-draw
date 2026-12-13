const tabs=['Sites','Apps','Componentes','3D','Animações','Sistemas']
const db=tabs.map(()=>[])
themes.forEach((t,i)=>{
 flows.forEach((name,f)=>db[+(f>=6)].push({title:t.brand+' · '+name,meta:t.area,i,f}))
 scales.forEach((name,v)=>db[5].push({title:t.brand+' · '+name,meta:t.area,i,v}))
})
;[...families,...charts].forEach((title,f)=>{
 for(let n=0;n<10;n++)db[2].push({title,meta:f<16?labelFor(f,n):series[n],f,n})
})
Object.keys(solids).forEach(shape=>Object.keys(finishes).forEach(material=>db[3].push({title:shape,meta:material})))
Object.keys(moves).forEach(title=>rhythms.forEach((meta,v)=>db[4].push({title,meta,v})))
let tab=0,selected=0,code='',fx=null,ext=''
const $=s=>document.querySelector(s)
const button=(text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
function navigate(index){
 tab=index;$('#search').value='';$('#nav').replaceChildren()
 tabs.forEach((x,j)=>{
  const b=button(x+' '+db[j].length,()=>navigate(j))
  b.setAttribute('aria-pressed',j===tab);$('#nav').append(b)
 })
 filter()
}
function filter(){
 const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const q=norm($('#search').value.trim())
 const options=$('#list')
 options.replaceChildren()
 db[tab].forEach((x,j)=>{
  if(norm(x.title+' '+x.meta).includes(q))options.add(new Option(x.title+' / '+x.meta,j))
 })
 $('#count').textContent=options.length+' resultados'
 options.disabled=!options.length
 show()
}
function show(){
 if(fx)fx.dispose()
 fx=null
 const root=$('#view'),list=$('#list'),row=db[tab][Number(list.value)],tools=$('#tools')
 root.replaceChildren();tools.replaceChildren()
 $('#status').textContent='';$('#source').open=false
 $('#copy').disabled=$('#save').disabled=!list.length
 if(!list.length){$('#name').textContent='Nenhum resultado';$('#raw').value=code='';return}
 selected=Number(list.value)
 const {title,meta,i,f,n,v}=row
 $('#name').textContent=title+' / '+meta
 ext='html'
 function frame(doc){
  const box=document.createElement('iframe')
  box.title=title;box.setAttribute('sandbox','allow-scripts allow-modals')
  box.srcdoc=doc;root.append(box)
 }
 if(tab<2){
  code=template(i,f);frame(code)
  tools.append(button(tab===0?"Baixar site · 6 telas":"Baixar app web · 3 telas",()=>download(project(i,f),"html")))
  $('#status').textContent='Prévia temporária. Salve o HTML para usar o armazenamento local.'
 }else if(tab===2){
  code=f<16?part(f,n,meta):chart(f-16,n)
  frame('<meta charset="utf-8"><style>body{margin:0;padding:6%;font:16px system-ui;background:#f5f2ec;color:#1f3130;display:grid;align-items:center;min-height:100vh;box-sizing:border-box}body>*{width:100%;margin:auto!important;max-width:480px}</style>'+code)
 }else if(tab===3){
  const src=shader(title,meta)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=480;canvas.style.touchAction='none';canvas.setAttribute('aria-label',title+' em '+meta)
  root.append(canvas)
  fx=render(canvas,src)
  if(fx){
   const play=button('Animar',()=>play.textContent=fx.toggle()?'Pausar':'Animar')
   tools.append(button('Girar',()=>fx.turn()),play)
  }else{root.innerHTML='<p>WebGL indisponível. O código continua acessível.</p>'}
  code=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} / ${meta}</title><style>body{background:#0b101a;text-align:center;color:white}canvas{display:block;width:min(90vw,75vh);margin:auto;touch-action:none}button{padding:16px}</style><canvas width="600" height="600" aria-label="${title} / ${meta}"></canvas><button id="turn">Girar</button> <button id="play">Animar</button><script>const fx=(${render.toString()})(document.querySelector('canvas'),${JSON.stringify(src)});if(fx){turn.onclick=fx.turn;play.onclick=()=>play.textContent=fx.toggle()?'Pausar':'Animar'}else document.body.textContent='WebGL indisponível · ${title} / ${meta}'<\/script></html>`
  tools.append(button('Só GLSL',()=>download(src,'frag')))
 }else if(tab===4){
  code=motion(title,v);ext='css'
  function replay(){
   root.innerHTML='<style>'+code+'</style><div class="'+code.split(' ')[1].split('{')[0]+'">'+artwork(v)+'</div>'
  }
  tools.append(button('Repetir',replay));replay()
 }else{
  const obj=tokens(i,v)
  code=':root{'+vars(obj)+'}';ext='css'
  root.innerHTML='<article style="'+vars(obj)+'"><small>'+meta+'</small><h2>'+themes[i].title+'</h2><p>'+scales[v]+' · '+obj.display+'</p><b>'+obj.accent+'</b><p>'+obj.bg+' / '+obj.ink+'</p></article>'
 }
 $('#raw').value=code
}
function download(data,suffix){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}))
 a.download='draw-'+tab+'-'+selected+(data===code?'':'-extra')+'.'+suffix;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('#save').onclick=()=>download(code,ext)
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(code);$('#status').textContent='Código copiado.'}
 catch{$('#source').open=true;$('#raw').select();$('#status').textContent='Selecione Copiar no menu do aparelho.'}
}
$('#list').onchange=show
$('#search').oninput=filter
for(const k of [-1,1])$('#arrows').append(button(k===1?'Próximo':'Anterior',()=>{
 const l=$('#list');if(l.length){l.selectedIndex=(l.selectedIndex+l.length+k)%l.length;show()}
}))
navigate(0)
