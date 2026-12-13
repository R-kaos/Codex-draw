function workspace(settings){
 const {pages,app,key}=settings
 const q=s=>document.querySelector(s)
 if(parent!==window)document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  const target=a&&document.getElementById(a.hash.slice(1))
  if(!target)return
  e.preventDefault()
  target.focus({preventScroll:true})
  target.scrollIntoView()
 })
 const tabs=q('#tabs'),group=q('#pages'),records=q('#records'),note=q('#memo'),message=q('#status')
 let entries=[],frames=[],selected=0,local=true
 const report=t=>message.textContent=t
 try{const a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a))entries=a.filter(x=>x&&typeof x.text==='string'&&typeof x.title==='string')}catch{local=false}
 const button=(name,fn)=>{const b=document.createElement('button');b.textContent=name;b.onclick=fn;return b}
 function store(){
  try{localStorage.setItem(key,JSON.stringify(entries));local=true}catch{local=false}
  report(local?'Alteração salva neste navegador.':'Sem armazenamento. Exporte antes de sair.')
  draw()
 }
 function draw(){
  const term=q('#search').value.toLowerCase()
  records.replaceChildren()
  entries.forEach((entry,i)=>{
   if(!(entry.title+entry.text).toLowerCase().includes(term))return
   const card=document.createElement('article'),h=document.createElement('strong'),p=document.createElement('p')
   h.textContent=entry.title;p.textContent=entry.text
   card.append(h,p,button('Editar nota',()=>{
    const edit=document.createElement('textarea')
    edit.setAttribute('aria-label','Editar nota');edit.value=entry.text
    const save=button('Atualizar',()=>{if(edit.value.trim()){entry.text=edit.value;store()}})
    card.replaceChildren(h,edit,save,button('Cancelar',draw));edit.focus()
   }),button('Remover',()=>{entries.splice(i,1);store();message.append(button('Desfazer',()=>{entries.splice(i,0,entry);store()}))}))
   records.append(card)
  })
  if(!records.childElementCount)records.textContent=term?'Nenhuma correspondência.':'Guarde o primeiro resultado na área de trabalho.'
  q('#download').disabled=!entries.length
 }
 function make(i){
  const frame=document.createElement('iframe')
  frame.title=pages[i].title;frame.setAttribute('sandbox','allow-scripts allow-modals')
  const skin='<style>body{max-width:100%;padding:clamp(12px,3vw,32px)}body>header,body>footer{display:none}body>main{min-height:0;padding:12px 0;margin:auto}'+(app?'h1{font-size:clamp(26px,5vw,44px)}':'h1{display:none}')+'</style>'
  frame.srcdoc=pages[i].html.replace('</head>',skin+'</head>').replace('</body>',`<script>new ResizeObserver(()=>parent.postMessage({kind:'height',h:document.body.offsetHeight},'*')).observe(document.body);addEventListener('message',function(event){
    if(event.source!==parent||event.data!=='snapshot')return
    const text=Array.from(document.querySelectorAll('main input,main textarea,main select')).map(x=>(x.labels?.[0]?.firstChild?.textContent||x.getAttribute('aria-label')||x.id)+' · '+x.value).join('\\n')
    parent.postMessage({kind:'result',text:[text,document.querySelector('#result')?.innerText].filter(Boolean).join('\\n')},'*')
  });<\/script></body>`)
  if(frames[i])frames[i].replaceWith(frame);else group.append(frame)
  frames[i]=frame
 }
 function go(i){
  selected=i
  if(i<pages.length&&!frames[i])make(i)
  frames.forEach((frame,j)=>frame.hidden=j!==i)
  if(i<pages.length)q('#step').textContent=pages[i].step
  q('#work').hidden=i===pages.length
  q('#log').hidden=i!==pages.length
  Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  if(i===pages.length)draw()
 }
 pages.forEach((p,i)=>tabs.append(button(app?p.title:'Abrir ferramenta',()=>go(i))))
 tabs.append(button('Meus registros',()=>go(pages.length)))
 q('#reset').onclick=()=>{make(selected);report('Exemplo reiniciado.')}
 q('#save').onclick=()=>{report('Preparando registro…');frames[selected].contentWindow.postMessage('snapshot','*')}
 addEventListener('message',e=>{
  if(e.data?.kind==='height'){
   const target=frames.find(f=>f&&f.contentWindow===e.source)
   if(target&&e.data.h>0)target.style.height=Math.max(200,Math.min(1150,e.data.h+8))+'px'
   return
  }
  if(e.source!==frames[selected]?.contentWindow||e.data?.kind!=='result')return
  const text=[e.data.text,note.value.trim()].filter(Boolean).join('\n')
  if(!text)return report('Preencha uma nota ou use a ferramenta antes de guardar.')
  entries.unshift({title:pages[selected].title+' · '+new Date().toLocaleString('pt-BR'),text});note.value='';store()
 })
 q('#download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(entries,null,2)],{type:'application/json'}))
  a.download=key+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 q('#search').oninput=draw
 go(0);if(!local)report('Armazenamento da prévia indisponível. Os registros duram apenas nesta sessão.')
}
function product(i,app){return app?workspacePage(i,true):edition(i,workspacePage(i,false))}
function workspacePage(i,app){
 const pair=app?i:pairs.findIndex(o=>o.ids.includes(i)),o=pairs[pair],ids=app?o.ids:[i],pages=ids.map(k=>projects[k])
 const title=app?o.title:pages[0].title,brand=app?o.brand:pages[0].name
 const surface=pages[0].html.match(/:root\s*\{([^}]+)\}/)[1]
 const css=basics+system(pair).css+(app?'':':root{'+surface+';--surface:var(--p);--text:var(--i);--action:var(--a);--onAction:var(--p);--display:var(--title);--radius:var(--r)}')+`
 body{max-width:${app?'860':'1320'}px;padding:clamp(12px,3vw,42px)}
 header,nav,.actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
 header{border-bottom:1px solid var(--line);padding-bottom:12px}
 header b{font-size:22px;letter-spacing:-.04em}
 h1{margin:0;font-size:clamp(30px,5vw,64px)}
 #intro{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px 0}
 #intro svg{flex:none;width:min(20%,94px);color:var(--action)}
 nav{justify-content:start;padding:8px 0}
 nav button{font-size:15px;margin:0;flex:auto}
 iframe{width:100%;height:clamp(510px,73vh,960px);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
 #step{font-size:16px;line-height:1.5;margin-top:0;padding-left:14px;border-left:3px solid var(--action)}
 article{border-top:1px solid var(--line);padding:16px 0}
 article p,output{white-space:pre-wrap}
 details{margin:14px 0}
 #status{font-weight:650}
 #log,#work{padding:12px 0}
 @media(min-width:980px){${app?'':'#work:not([hidden]){display:grid;grid-template-columns:minmax(0,3fr) minmax(230px,1fr);gap:24px}'}}
 @media(max-width:520px){#intro{margin:14px 0}nav button{font-size:14px;padding:8px;min-width:88px}nav{gap:4px}.panel{padding:14px}}
 @media(prefers-reduced-motion:no-preference){iframe:not([hidden]),#log:not([hidden]){animation:enter .28s ease-out}}`
 const mast=app?`<header><b>${icon(ids[0])}${brand}</b>`:`<header><b>${brand}</b><small>${pages[0].category}</small></header>`
 return sheet(title,css+(app?library.fonts+library.appcss:''),`${mast}
 <details><summary>Como usar</summary><p>${app?o.goal:'Experimente a ferramenta, registre suas observações e guarde o resultado. '+pages[0].step}</p>
 <p>Os registros incluem campos e resultado textual. Não restauram desenhos, mídia ou o estado de uma partida. Dados de demonstração, sem transações. O histórico fica neste navegador quando permitido.</p></details>
 ${app?`</header><div id="intro" class="${title.split(' ').some(s=>s.length>15)?'long':''}"><h1>${title}</h1><figure aria-hidden="true">${pages[0].art}</figure></div>`:''}
 <nav id="tabs" aria-label="Áreas"></nav>
 <main><section id="work"><div id="pages"></div><aside><p id="step"></p><label>Observação<textarea id="memo" rows="3" placeholder="O que deseja lembrar?"></textarea></label><div class="actions"><button class="primary" id="save">Guardar resultado</button><button id="reset">Reiniciar</button></div></aside></section>
 <section id="log" hidden><div class="actions"><label>Pesquisar <input type="search" id="search"></label><button id="download">Exportar JSON</button></div><div id="records"></div></section><output id="status"></output></main>`,
 '('+workspace.toString()+')('+escapeDoc({pages:pages.map(({html,title,step})=>({html,title,step})),app,key:'atlas5-'+(app?'app':'site')+i})+')').replace('<body>',app?'<body data-layout="'+appLayout(i)+'">':'<body>')
}
