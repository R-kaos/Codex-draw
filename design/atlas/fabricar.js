// O catálogo embutido contém somente os documentos autorais locais.
const {projects,pairs,icons,movesets,controls}=library
const escapeDoc=x=>JSON.stringify(x).replaceAll('<','\\u003c')
const serial=n=>String(n+1).padStart(3,'0')
const sheet=(name,css,html,script='')=>`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title><style>${css}</style></head><body>${html}<script>${script}<\/script></body></html>`
const basics=`*{box-sizing:border-box}body{margin:auto;color:#1b2324;background:#f9f8f3;font:16px/1.5 system-ui;overflow-wrap:anywhere}h1,h2{line-height:1.08;letter-spacing:-.04em}button,select,textarea,input,summary{font:inherit;max-width:100%;min-height:46px;border:1px solid;border-radius:8px;padding:10px;background:transparent;color:inherit;cursor:pointer}button:hover{box-shadow:inset 0 0 0 1px}button:disabled{opacity:.55}textarea,output,label{display:block;margin:10px 0}input[type=checkbox]{vertical-align:middle}button{margin:3px}textarea{width:100%}img{max-width:100%}button[aria-pressed=true]{background:#164c3d;color:white}:focus-visible{outline:3px solid #c46c2f;outline-offset:2px}[hidden]{display:none!important}small{font:13px/1.4 monospace}option{color:#111;background:white}dialog{max-width:min(96vw,520px)}@media(prefers-reduced-motion:no-preference){dialog[open],.enter{animation:enter .24s ease-out}@keyframes enter{from{opacity:0;transform:translateY(10px)}}}`
function gesture(i){
 const [name,a,b]=movesets[i],id='cd'+serial(i)
 return `/* ${name} */ @keyframes ${id}{0%{${a}}58%{${b}}100%{opacity:1;transform:none;filter:none;clip-path:none}}
 @media(prefers-reduced-motion:no-preference){.${id}{animation:${id} .76s cubic-bezier(.23,.68,.23,1) both;transform-origin:center;transform-box:fill-box}}`
}
function icon(i){
 let [name,d]=icons[i]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="-5 -5 34 34" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${name}"><style>${gesture(i)}</style><path class="cd${serial(i)}" d="${d}"/></svg>`
}
function control(i){
 const [name,body,code]=controls[i]
 return sheet(name,basics+'body{padding:6%;max-width:610px}output{font-weight:bold}progress{max-width:100%}',`<h2>${name}</h2>${body}<output aria-live="polite"></output>`,`const q=s=>document.querySelector(s),list=s=>Array.from(document.querySelectorAll(s)),b=q('button'),field=q('input,textarea,select'),show=x=>q('output').textContent=x;\n${code}`)
}
function system(i){
 const o=pairs[i],source=projects[o.ids[0]].html
 const attr=x=>source.match(new RegExp('--'+x+':([^;]+);'))[1].trim()
 const [surface,text,action]=['p','i','a'].map(attr)
 const night=parseInt(surface.slice(1,3),16)<140
 const compact=o.ids[0]>=29&&o.ids[0]<=68
 const unit=compact?4:6
 const tk={surface,text,action,onAction:surface,secondary:'color-mix(in srgb,'+text+' 8%,'+surface+')',line:'color-mix(in srgb,'+text+' 55%,'+surface+')',danger:night?'#ffada5':'#821f16',good:night?'#98f5be':'#12552e',focus:action,display:attr('title'),body:'400 1rem/1.55 system-ui',caption:'500 .84rem/1.4 monospace',radius:attr('r'),target:compact?'46px':'50px',duration:compact?'160ms':'260ms',measure:compact?'48ch':'62ch',...Object.fromEntries([1,2,3,4,6,8].map(k=>['space'+k,unit*k+'px']))}
 const css=':root{\n'+Object.entries(tk).map(([k,v])=>' --'+k+': '+v+';').join('\n')+'\n}'+`
body{background:var(--surface);color:var(--text);font:var(--body);max-width:1080px;padding:clamp(18px,4vw,56px)}
h1{font:var(--display);letter-spacing:-.055em}p{max-width:var(--measure)}small{font:var(--caption)}
.panel{background:var(--secondary);padding:var(--space4);border-radius:var(--radius)}
button,input,textarea,select{min-height:var(--target);border-radius:var(--radius);border:1px solid var(--line);padding:var(--space2) var(--space3)}
button.primary,button[aria-pressed=true]{background:var(--action);color:var(--onAction)}
button:not(:disabled):hover{text-decoration:underline}button:active{transform:translateY(1px)}:disabled{opacity:.55;cursor:default}
[aria-invalid=true],.error{color:var(--danger);border-color:var(--danger)}.ok{color:var(--good)}
:focus-visible{outline:3px solid var(--focus);outline-offset:4px}
.tools{display:flex;gap:var(--space2);flex-wrap:wrap}.columns>*{min-width:0}.columns{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space4)}
@media(min-width:800px){.columns{grid-template-columns:${compact?'1fr 1fr':'1.3fr 1fr'}}}
@media(prefers-reduced-motion:no-preference){button{transition:transform var(--duration)}}`
 return {tk,css,pattern:o.layout,rule:o.rule,name:o.brand,version:'1.0',examples:o.ids.map(k=>projects[k].name)}
}
function handbook(i){
 let o=pairs[i],s=system(i)
 return sheet(o.brand,basics+s.css,`<small>GUIA DE INTERFACE / ${serial(i)}</small><h1>${o.brand}</h1><p>${o.layout}. ${o.rule}</p>
 <div class="columns"><section class="panel"><h2>${o.title}</h2><p>${o.goal}</p><div class="tools"><button class="primary" aria-pressed="false">Selecionar</button><button type="reset">Limpar</button><button disabled>Indisponível</button></div>
 <label>Nome do registro<input required placeholder="Digite para testar"></label><output aria-live="polite"></output></section>
 <section><h2>Uso e limites</h2><p>Em telas estreitas, siga a ordem da tarefa em uma coluna. A partir de 800 px, mantenha a ação junto da informação usada na decisão.</p><p>Reserve o tom de destaque para a escolha ativa. Sinalize erros por texto e preserve o valor. O foco deve continuar visível sem movimento.</p>
 ${Object.entries(s.tk).slice(0,9).map(([k,v])=>'<div style="border-left:32px solid '+v+';padding-left:12px;margin:6px 0">'+k+' · '+v+'</div>').join('')}</section></div>
 <details><summary>Tokens e componentes CSS</summary><pre style="white-space:pre-wrap"></pre></details><p>Revisão 1.0 · teste teclado, contraste, zoom e retorno nos exemplos ${s.examples.join(' e ')} antes de alterar os tokens.</p>`,
 `const input=document.querySelector('input'),msg=document.querySelector('output');document.querySelector('pre').textContent=${escapeDoc(s.css)};
 document.querySelector('.primary').onclick=e=>{const valid=!!input.value.trim();input.setAttribute('aria-invalid',!valid);msg.className=valid?'ok':'error';msg.textContent=valid?'Selecionado · '+input.value:'Informe um nome';e.currentTarget.setAttribute('aria-pressed',valid);if(!valid)input.focus()};document.querySelector('[type=reset]').onclick=()=>{input.value='';input.removeAttribute('aria-invalid');msg.textContent='';document.querySelector('.primary').setAttribute('aria-pressed',false)}`)
}
function effect(i){
 const name=Object.keys(campos)[i],src=shader(name,Object.keys(finishes)[i%5])
 return sheet(name,basics+'body{background:#0b1018;color:white;text-align:center}canvas{display:block;width:min(96vw,68vh);margin:auto;touch-action:none}',`<h2>${name}</h2><canvas width="480" height="480" aria-label="Forma tridimensional · ${name}"></canvas><button id="turn">Girar</button><button id="play">Animar</button><section hidden>${icon(i)}<p>WebGL indisponível. Símbolo alternativo.</p></section>`,`const canvas=document.querySelector('canvas');let fx;try{fx=(${render.toString()})(canvas,${escapeDoc(src)})}catch{}if(fx){document.querySelector('#turn').onclick=fx.turn;document.querySelector('#play').onclick=e=>e.target.textContent=fx.toggle()?'Pausar':'Animar'}else{canvas.hidden=true;document.querySelector('section').hidden=false;document.querySelectorAll('button').forEach(b=>b.disabled=true)}`)
}
function mini(i){
 const name='cd-tool-'+serial(i),p=projects[i]
 return `class Tool extends HTMLElement{
 connectedCallback(){
 if(this.shadowRoot)return;
 const root=this.attachShadow({mode:'open'}),frame=document.createElement('iframe')
 frame.title=${escapeDoc(p.title)}
 frame.setAttribute('sandbox','allow-scripts allow-modals')
 frame.style='width:100%;height:var(--height,720px);border:0;display:block;'
 frame.srcdoc=${escapeDoc(p.html)}
 root.append(frame)
 }
}
if(!customElements.get('${name}'))customElements.define('${name}',Tool)
export default Tool`
}
