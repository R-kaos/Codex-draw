const flows=['Mostra','Agenda','Loja de guias','Revista','Proposta','Oficina','Tarefas','Caderno','Planejador']
function template(i,f){
 const t=themes[i], v=(i+f)%3
 const buttons=(arr)=>arr.map((x,n)=>`<button data-n="${n}">${x}</button>`).join('')
 const opts=t.items.map(x=>'<option>'+x+'</option>').join('')
 const name=t.brand+' · '+flows[f]
 const title=f<6?t.title:['Hoje','Anotações','Meu plano'][f-6]
 const views=[
 `<div class="split"><figure id="art"></figure><div><small>COLEÇÃO</small><h2 id="item"></h2><p id="step"></p><button id="prev">Anterior</button> <button id="next">Próximo</button></div></div><div id="list">${buttons(t.items)}</div>`,
 `<h2>Escolha uma sessão</h2><form><label>Assunto<select>${opts}</select></label><label>Dia<input type="date" required></label><label>Horário<select><option>09h</option><option>14h</option><option>18h</option></select></label><button>Guardar na agenda</button></form><div id="list"></div>`,
 `<div class="grid">${t.items.map((x,n)=>`<article>${artwork(i,n)}<h2>${x}</h2><button data-n="${n}">Adicionar · R$ ${(n+1)*15}</button></article>`).join('')}</div><h2>Sacola</h2><div id="list"></div><button id="finish">Revisar pedido</button>`,
 `<label>Pesquisar na edição<input type="search" placeholder="Digite um assunto"></label><div id="list" class="rows"></div><dialog><button id="close">Fechar</button><article></article></dialog>`,
 `<div class="split"><div><h2>Monte uma proposta</h2><p>Uma sessão individual ou em grupo. Valores ilustrativos.</p></div><form><label>Projeto<select>${opts}</select></label><label>Participantes<input type="number" value="1" min="1" max="50" required></label><label>Duração<select><option>1 hora</option><option>2 horas</option><option>3 horas</option></select></label><button>Gerar resumo</button></form></div><strong id="price"></strong>`,
 `<div class="split"><div><small>OFICINA PRÁTICA</small><h2 id="item"></h2><progress max="3"></progress><p id="step"></p><button id="prev">Voltar</button> <button id="next">Concluir etapa</button></div><figure id="art"></figure></div>`,
 `<progress max="3"></progress><div id="list" class="rows"></div><button id="reset">Recomeçar</button>`,
 `<form><label>Assunto<select>${opts}</select></label><label>Nova anotação<textarea required maxlength="1200"></textarea></label><button>Salvar</button></form><div id="list"></div>`,
 `<form><label>Atividade<select>${t.tasks.map(x=>'<option>'+x+'</option>').join('')}</select></label><label>Quando<input type="datetime-local" required></label><button>Agendar</button></form><div id="list"></div>`
 ]
 return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title>
<style>:root{${vars(tokens(i,v))}}
*{box-sizing:border-box}body{margin:auto;max-width:${f<6?1160:560}px;background:var(--bg);color:var(--ink);padding:clamp(16px,5vw,70px);font:16px/1.55 system-ui;overflow-wrap:anywhere}
header,footer,.line{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:16px 0;border-bottom:1px solid}
header b{font-size:22px;letter-spacing:-.05em}small,footer{font:600 13px monospace}
h1,h2{font:var(--weight) clamp(2.3rem,${f<6?7:5}vw,${f<6?6:3.5}rem)/1.03 var(--display);letter-spacing:-.045em;text-wrap:balance}
h2{font-size:clamp(1.4rem,3vw,2.5rem)}p{max-width:var(--measure)}
.split,.grid,form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:var(--gap);align-items:center}
figure{margin:0;text-align:center}svg{width:100%;max-height:38vh;color:var(--accent)}
button,input,textarea,select{font:inherit;padding:10px 14px;min-height:var(--target);border-radius:var(--radius);border:1px solid;max-width:100%;background:var(--bg);color:var(--ink)}
button{cursor:pointer;margin:4px 0;transition:opacity var(--speed)}
button+button{margin-left:4px}button:hover{opacity:.82}button:disabled{opacity:.5}
button[type=submit],form button,#next,[aria-pressed=true],#finish{background:var(--accent);color:var(--bg)}
label,input,textarea,select,progress,output{display:block;width:100%;accent-color:var(--accent)}
textarea{height:7em}label{font-weight:600}form{align-items:end;margin:24px 0}form button{margin:0}
.rows button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid;border-radius:0;margin:0;padding:20px 0}
output,footer,#list{margin-top:24px}dialog{background:var(--bg);color:var(--ink);max-width:min(92vw,560px);border:1px solid}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
@media(prefers-reduced-motion:reduce){button{transition:none}}
</style><header><b>${t.brand}</b><small>${t.area} / ${flows[f]}</small></header><main><h1>${title}</h1>${views[f]}<output id="msg"></output></main><footer>Estudo fictício · Dados locais <span id="state"></span></footer>
<script>(${runFlow.toString()})(${JSON.stringify(t)},${f},${i},${artwork.toString()})<\/script></html>`
}
function runFlow(t,f,i,art){
 const $=s=>document.querySelector(s),list=$('#list'),form=$('form'),msg=$('#msg'),key='draw-v3-'+i+'-'+f
 let data=[],step=0
 try{data=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(data))data=[]}catch{}
 function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{$('#state').textContent='Só nesta sessão'}
 }
 function rows(){
  list.replaceChildren()
  data.forEach((x,n)=>{
   const line=document.createElement('div'),b=document.createElement('button')
   line.className='line';line.append(String(x));b.textContent='Remover'
   b.onclick=()=>{data.splice(n,1);save();rows();msg.textContent='Removido'}
   line.append(b);list.append(line)
  })
  if(!data.length)list.textContent='Nenhum registro.'
 }
 if(f===0||f===5){
  function show(n){
   step=n;$('#art').innerHTML=art(i,n)
   $('#item').textContent=f===0?t.items[n]:t.tasks[n]||'Oficina concluída'
   $('#step').textContent=f===0?(n+1)+' / 3':n+' de 3 etapas concluídas'
   if(f===5){$('progress').value=n;$('#prev').disabled=!n;$('#next').disabled=n===3}
   document.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.n)===n))
  }
  $('#prev').onclick=()=>show((step+2)%3)
  $('#next').onclick=()=>show(f===0?(step+1)%3:step+1)
  document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>show(Number(b.dataset.n)))
  show(0)
 }
 if([1,7,8].includes(f)){
  rows()
  form.onsubmit=e=>{
   e.preventDefault()
   const a=Array.from(form.elements).slice(0,-1).map(el=>el.value.trim())
   if(a.includes('')){msg.textContent='Preencha os campos.';return}
   const x=f===7?a.join(' · '):a.slice(1).join(' ')+ ' · '+a[0]
   if(f!==7&&data.some(y=>y.split(' · ')[0]===x.split(' · ')[0])){msg.textContent='Horário ocupado.';return}
   data.push(x);if(f!==7)data.sort();save();rows();form.reset();msg.textContent='Salvo neste navegador.'
  }
 }
 if(f===2){
  function cart(){
   list.replaceChildren();let total=0
   t.items.forEach((x,n)=>{
    if(!data[n])return
    const row=document.createElement('div'),b=document.createElement('button')
    row.className='line';row.append(data[n]+' × '+x);total+=data[n]*(n+1)*15
    b.textContent='Retirar um';b.onclick=()=>{data[n]--;cart()};row.append(b);list.append(row)
   })
   save();msg.textContent='Total · R$ '+total;$('#finish').disabled=!total
   $('#finish').onclick=()=>{msg.textContent='Pedido local · R$ '+total+' · Nenhum pagamento efetuado.'}
  }
  document.querySelectorAll('[data-n]').forEach((b,n)=>b.onclick=()=>{data[n]=(data[n]||0)+1;cart()});cart()
 }
 if(f===3){
  $('#close').onclick=()=>$('dialog').close()
  $('input').oninput=()=>{
   list.replaceChildren()
   t.items.forEach((x,n)=>{
    if(!x.toLowerCase().includes($('input').value.toLowerCase()))return
    const b=document.createElement('button');b.textContent=x+' ↗'
    b.onclick=()=>{
     $('article').innerHTML=art(i,n)+'<h2>'+x+'</h2><p>Exercício de campo · '+t.tasks[n]+'. Antes de começar, descreva o resultado esperado. Repita o exercício mudando uma condição e compare os dois registros.</p>'
     $('dialog').showModal()
    };list.append(b)
   })
   msg.textContent=list.children.length+' textos'
  };$('input').oninput()
 }
 if(f===4){
  const [topic,num,time]=form.elements
  form.oninput=()=>{msg.textContent='';$('#price').textContent=form.checkValidity()?'R$ '+Number(num.value)*(time.selectedIndex+1)*(50+topic.selectedIndex*25):'Confira os dados'}
  form.onsubmit=e=>{e.preventDefault();msg.textContent=[topic.value,num.value+' participante(s)',time.value,$('#price').textContent].join(' · ')}
  form.oninput()
 }
 if(f===6){
  function show(){
   list.replaceChildren()
   t.tasks.forEach((x,n)=>{
    const b=document.createElement('button');b.textContent=(data[n]?'✓ ':'○ ')+x;b.setAttribute('aria-pressed',!!data[n])
    b.onclick=()=>{data[n]=!data[n];save();show();list.children[n].focus()};list.append(b)
   })
   $('progress').value=data.filter(Boolean).length;msg.textContent=$('progress').value+' de 3'
  }
  $('#reset').onclick=()=>{data=[];save();show()};show()
 }
}

// Reúne documentos autônomos da mesma marca em uma única experiência offline.
function project(i,start){
 const isApp=start>=6,t=themes[i],from=isApp?6:0
 const names=flows.slice(from,isApp?9:6)
 const pages=names.map((_,j)=>template(i,from+j))
 const data=JSON.stringify(pages).replaceAll('<','\\u003c')
 return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.brand} · ${t.area}</title>
<style>:root{${vars(tokens(i,0))}}*{box-sizing:border-box}body{background:var(--bg);color:var(--ink);margin:0;display:flex;flex-direction:${isApp?'column-reverse':'column'};height:100vh;height:100dvh}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;padding:6px 4px;padding-bottom:max(6px,env(safe-area-inset-bottom));border-${isApp?'top':'bottom'}:1px solid}
a{font:600 14px system-ui;min-height:46px;display:grid;place-items:center;color:inherit;text-decoration:none;padding:6px 10px;border-radius:9px}
a[aria-current]{color:var(--bg);background:var(--accent)}
iframe{flex:1;width:100%;border:0;min-height:0}
@media(max-width:600px){nav{display:grid;grid-template-columns:repeat(3,1fr)}a{font-size:13px;padding:4px;text-align:center}}</style>
<nav>${names.map((x,j)=>'<a href="#'+j+'">'+x+'</a>').join('')}</nav><iframe title="Conteúdo"></iframe>
<script>const pages=${data};function go(){
const n=Number(location.hash.slice(1));const j=location.hash&&pages[n]?n:${start-from};
const frame=document.querySelector('iframe');frame.srcdoc=pages[j];document.querySelectorAll('a').forEach((a,k)=>{if(j===k){a.setAttribute('aria-current','page');frame.title=a.textContent}else a.removeAttribute('aria-current')})
}window.onhashchange=go;go()<\/script></html>`
}
