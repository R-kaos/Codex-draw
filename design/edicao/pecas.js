// Cada peça exporta um elemento independente. Sem dependências de rede.
const pieces = [
 ['Divisor de imagens', [70,79], '<div class="stage"><div class="layer">@0</div><div class="layer second">@1</div></div><label>Revelar paisagem<input type="range" value="50"></label>',
 '.second{clip-path:inset(0 0 0 var(--x,50%))}.stage:after{content:"";position:absolute;inset:0 auto 0 var(--x,50%);width:2px;background:white}',
 ({q,emit})=>{q('input').oninput=e=>{q('.stage').style.setProperty('--x',e.target.value+'%');emit(e.target.value+'%')}}],
 ['Disco de ajuste', [], '<div class="knob"></div><label>Intensidade<input type="range" value="50" step="1"></label><button>Zerar</button>',
 '.knob{width:60%;margin:24px auto 32px;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#171915 0 1deg,transparent 1deg 6deg);position:relative}.knob:after{content:"";position:absolute;inset:7%;border-radius:50%;background:radial-gradient(circle at 50% 10%,#ffa36d 3%,transparent 4%),linear-gradient(#333,#121212);transform:rotate(var(--a,0deg));box-shadow:0 6px 12px #0003}',
 ({q,emit})=>{const f=q('input'),run=()=>{q('.knob').style.setProperty('--a',(f.value-50)*2.7+'deg');emit(f.value+'%')};f.oninput=run;q('button').onclick=()=>{f.value=0;run()};run()}],
 ['Pilha de gravuras',[26,40,19],'<div class="stage stack"><div class="layer">@0</div><div class="layer">@1</div><div class="layer">@2</div></div><button>Próxima gravura</button>',
 '.stage.stack{overflow:visible;margin:9% auto;width:83%}.stack .layer:first-child{transform:rotate(8deg)}.stack .layer:nth-child(2){transform:rotate(-7deg)}.layer{transition:transform .42s}',
 ({q,all,emit})=>{const sheets=all('.layer');q('button').onclick=()=>{const top=q('.stack').lastElementChild;q('.stack').prepend(top);emit(['Cultivo','Mundo','Pão'][sheets.indexOf(q('.stack').lastElementChild)])}}],
 ['Régua de medida',[],'<div class="tape"><i></i></div><label>Comprimento em cm<input type="range" min="1" max="180" value="90"></label><button>Metade</button>',
 '.tape{height:115px;background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 2.5%) 0 100%/100% 22px no-repeat,repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 12.5%) 0 100%/100% 44px no-repeat,#ffd368;position:relative}.tape i{position:absolute;inset:0 auto 0 50%;width:4px;background:#a02019}',
 ({q,emit})=>{const f=q('input'),run=()=>{q('i').style.left=(f.value-1)*99/179+'%';emit(f.value+' cm')};f.oninput=run;q('button').onclick=()=>{f.value=Math.max(1,Math.round(f.value/2));run()};run()}],
 ['Foco por lente',[8],'<div class="stage"><div class="layer">@0</div></div><label>Zoom<input type="range" value="100" min="100" max="300"></label><button>Ajustar à tela</button>',
 '.layer{transition:scale .15s;transform-origin:var(--point,center)}',
 ({q,emit})=>{const l=q('.layer'),f=q('input'),run=()=>{l.style.scale=f.value/100;emit(f.value+'%')};q('.stage').onpointermove=e=>{let b=e.currentTarget.getBoundingClientRect();l.style.setProperty('--point',(e.clientX-b.left)+'px '+(e.clientY-b.top)+'px')};f.oninput=run;q('button').onclick=()=>{f.value=100;run()};run()}],
 ['Sequência de cor',[],'<div class="swatches"></div><button>Inverter ordem</button> <button>Avançar uma cor</button>',
 '.swatches{display:flex;height:220px}.swatches b{display:flex;align-items:end;justify-content:center;flex:1;writing-mode:vertical-rl;padding:14px 5px;cursor:default}.swatches b:hover{flex:1.7}',
 ({q,all,emit})=>{const colors=['#193730','#524434','#974135','#f6cab0','#eae1ca'];function show(){q('.swatches').replaceChildren(...colors.map(c=>{const b=document.createElement('b');b.textContent=c;b.style.background=c;b.style.color=c<'#a'?'white':'black';return b}));emit(colors.join(' '))}all('button')[0].onclick=()=>{colors.reverse();show()};all('button')[1].onclick=()=>{colors.unshift(colors.pop());show()};show()}],
 ['Confirmação por percurso',[],'<label>Deslize até o fim para confirmar<input type="range" min="0" max="100" value="0"></label><button>Confirmar</button>',
 'input[type=range]{accent-color:#295642;height:64px}',
 ({q,emit})=>{const f=q('input'),button=q('button'),run=()=>{const ok=f.value==='100';button.textContent=ok?'Desfazer':'Confirmar';emit(ok?'Confirmado':'Aguardando')};f.oninput=run;button.onclick=()=>{f.value=f.value==='100'?0:100;run()};run()}],
 ['Vistas em perspectiva',[7,28],'<div class="stage"><div class="layer">@0</div><div class="layer">@1</div></div><button>Separar planos</button>',
 '.stage{perspective:700px}.stage .layer{transition:transform .48s;transform:rotateY(22deg) scale(.8)}.stage.open .layer:first-child{transform:translateX(-22%) rotateY(43deg) scale(.6)}.stage.open .layer:last-child{transform:translateX(22%) rotateY(-43deg) scale(.6)}',
 ({q,emit})=>{const b=q('button');b.onclick=()=>{const open=q('.stage').classList.toggle('open');b.setAttribute('aria-pressed',open);b.textContent=open?'Sobrepor':'Separar planos';emit(open?'Duas vistas':'Uma vista')}}],
 ['Sanfona de portfólio',[13,16,24],'<div class="accordion"><button aria-label="Flor">@0</button><button aria-label="Selo">@1</button><button aria-label="Café">@2</button></div>',
 '.accordion{display:flex;gap:4px}.accordion button{flex:1;padding:0;overflow:hidden;border:none;border-radius:0;height:240px;min-width:0;transition:flex .4s}.accordion button[aria-pressed=true]{flex:4}.accordion svg{height:100%;min-width:185px;max-width:none}',
 ({all,emit})=>{const buttons=all('button');buttons.forEach(b=>b.onclick=()=>{buttons.forEach(el=>el.setAttribute('aria-pressed',el===b));emit(b.ariaLabel||b.getAttribute('aria-label'))});buttons[0].click()}],
 ['Seletor de enquadramento',[81],'<div class="stage"><div class="layer">@0</div></div><div class="sizes"><button>1:1</button> <button>4:5</button> <button>16:9</button></div>',
 '.stage{transition:aspect-ratio .28s}.stage .layer svg{height:100%}',
 ({q,all,emit})=>{all('button').forEach(b=>b.onclick=()=>{const ratio=b.textContent.replace(':',' / ');q('.stage').style.aspectRatio=ratio;emit(b.textContent);all('button').forEach(el=>el.setAttribute('aria-pressed',el===b))})}],
 ['Fita de capítulos',[],'<div class="steps"><button>Ideia</button><button>Estudo</button><button>Peça</button></div><div class="timeline"><i></i></div><p></p>',
 '.steps{display:flex;justify-content:space-between;gap:3px}.steps button{border:0;border-radius:0;padding:0 5px}.timeline{background:#0002;height:6px;margin:16px 0}.timeline i{display:block;height:100%;width:0;background:#b34e17;transition:width .32s}p{font:32px/1.1 Georgia,serif}',
 ({q,all,emit})=>{const steps=all('button');steps.forEach((b,i)=>b.onclick=()=>{steps.forEach(el=>el.setAttribute('aria-pressed',el===b));q('i').style.width=(i+1)/3*100+'%';q('p').textContent=['O que precisa ficar claro?','Teste a forma em escala.','Confira o acabamento.'][i];emit((i+1)+' de 3')});steps[0].click()}],
 ['Tipografia de largura variável',[],'<div class="letters">Forma</div><label>Espaçamento<input type="range" min="-6" max="14" value="0"></label><button>Restaurar</button>',
 '.letters{font:600 clamp(40px,12vw,84px)/1.3 system-ui;letter-spacing:var(--space,0);padding:24px 0;overflow-wrap:anywhere;transition:letter-spacing .15s}',
 ({q,emit})=>{const f=q('input'),run=()=>{q('.letters').style.setProperty('--space',f.value/100+'em');emit(f.value/100+' em')};f.oninput=run;q('button').onclick=()=>{f.value=0;run()};run()}]
]
function exportPiece(index) {
 const [title,ids,markup,rules,setup]=pieces[index]
 const name='cd-action-'+serial(index)
 const inner=markup.replace(/@(\d)/g,(_,k)=>{const p=projects[ids[k]-1];return p.art.replace('<svg ','<svg style="background:'+p.colors[0]+'" ')})
 const style=`:host{display:block;background:var(--cd-paper,#f3ecdf);color:var(--cd-ink,#20241e);font:16px/1.45 system-ui;padding:6%;text-align:left}
 *{box-sizing:border-box}button{font:inherit;background:transparent;color:inherit;border:1px solid;border-radius:32px;padding:10px 15px;min-height:46px;cursor:pointer;margin-block:5px}
 button[aria-pressed=true]{background:var(--cd-ink,#20241e);color:var(--cd-paper,#f3ecdf)}
 input{width:100%;min-height:48px;display:block;accent-color:currentColor}
 label,output{display:block;margin:12px 0}output{font-weight:660;overflow-wrap:anywhere}
 .stage{width:100%;aspect-ratio:1;position:relative;overflow:hidden;margin-bottom:15px}
 .layer{position:absolute;inset:0}svg{display:block;width:100%;height:100%}
 :focus-visible{outline:3px solid currentColor;outline-offset:3px}
 ${rules}
 @media(prefers-reduced-motion:reduce){*{transition:none!important}}`
 const code=`if(!customElements.get('${name}')) customElements.define('${name}',class extends HTMLElement{
 constructor(){
  super()
  const root=this.attachShadow({mode:'open'})
  root.innerHTML=${JSON.stringify('<style>'+style+'</style>'+inner+'<output aria-live="polite"></output>')}
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s))
  const emit=value=>{q('output').textContent=value;this.dispatchEvent(new CustomEvent('cd-change',{detail:value,bubbles:true,composed:true}))}
  ;(${setup.toString()})({q,all,emit})
 }
})`
 return {code,name,html:sheet(title,'body{margin:5vh auto;max-width:520px;background:#f3ecdf;font:16px system-ui}h1{font-size:22px;margin:0 6%}', '<h1>'+title+'</h1><'+name+'></'+name+'>',code)}
}
