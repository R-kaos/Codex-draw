// Cada fábrica devolve um fragmento independente. Dados externos devem ser escapados.
const fields={
 'Texto':['text','Nome','autocomplete="name"'],'E-mail':['email','E-mail','autocomplete="email"'],
 'Telefone':['tel','Telefone','autocomplete="tel"'],'Busca':['search','Pesquisar',''],
 'Endereço web':['url','Site','placeholder="https://…"'],'Quantidade':['number','Quantidade','min="1"'],
 'Data':['date','Data',''],'Hora':['time','Hora',''],'Cor':['color','Cor','value="#df5926"'],'Escala':['range','Intensidade','min="0" max="10"']
}
const options=['Ordem','Tamanho','Prioridade','Período','Tema','Formato','Idioma','Entrega','Visão','Ritmo']
const values=['Recentes,Antigos','Pequeno,Médio,Grande','Normal,Alta','Dia,Semana,Mês','Claro,Escuro','PNG,PDF,SVG','PT,EN,ES','Retirada,Envio','Grade,Lista','Lento,Rápido']
const actions=['Notificações','Modo offline','Legendas','Repetição','Economia de dados','Sincronização','Lembretes','Contraste alto','Correção automática','Prévia']
const blocks=['Resumo','Etapas','Materiais','Detalhes','Medidas','Instruções','Créditos','Prazos','Opções','Suporte']
const icons=['M3 12H21M12 3V21','M4 4L20 20M4 20L20 4','M3 12L10 19L21 5','M4 12H20L13 5M20 12L13 19','M20 12H4L11 5M4 12L11 19','M4 5H20M4 12H20M4 19H20','M5 5H19V19H5Z','M12 3V16L6 10M12 16L18 10M4 21H20','M3 10L12 3L21 10V21H3Z','M8 4L20 12L8 20Z']
const iconNames=['Adicionar','Fechar','Confirmar','Avançar','Voltar','Menu','Parar','Baixar','Início','Reproduzir']
function part(f,n,label,body='Conteúdo de exemplo'){
 const choices=values[n].split(',')
 const icon=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${icons[n]}"/></svg>`
 const group=choices.map((x,j)=>`<label><input type="radio" name="choice${n}" value="${x}" ${j?'':'checked'}> ${x}</label>`).join('')
 const [type,,attrs]=Object.values(fields)[n]
 const html=[
 `<label>${label}<input type="${type}" ${attrs}></label>`,
 `<form><label>${label}<input required type="${type}" ${attrs}></label><button>Confirmar</button><output></output></form>`,
 `<label>${label}<select>${choices.map(x=>'<option>'+x+'</option>').join('')}</select></label>`,
 `<form><fieldset><legend>${label}</legend>${group}</fieldset></form>`,
 `<label><input type="checkbox" role="switch"> ${label}</label>`,
 `<details><summary>${label}</summary><p>${body}</p></details>`,
 `<button type="button" aria-label="${label}">${icon}</button>`,
 `<button type="button" aria-pressed="false">${icon} ${label}</button>`,
 `<button type="button">${label}</button><dialog><h2>${label}</h2><p>${body}</p><form method="dialog"><button>Fechar</button></form></dialog>`,
 `<label>${label} <progress value="${n+1}" max="10"></progress> ${n+1}/10</label>`,
 `<label>${label} <meter min="0" max="100" low="30" high="80" value="${(n+1)*10}"></meter> ${(n+1)*10}%</label>`,
 `<article><h3>${label}</h3><p>${body}</p><button type="button">Copiar</button><output></output></article>`,
 `<fieldset><legend>${label}</legend><button type="button" aria-label="Diminuir">−</button> <output>${n+1}</output> <button type="button" aria-label="Aumentar">+</button></fieldset>`,
 `<fieldset><legend>${label}</legend>${choices.map(x=>'<label><input type="checkbox"> '+x+'</label>').join('')}</fieldset>`,
 `<div role="status">${icon}<strong>${label}</strong><p>${body}</p><button type="button">Dispensar</button></div>`,
 `<label>${label}<textarea maxlength="${(n+1)*100}"></textarea></label><output>0 / ${(n+1)*100}</output>`
 ][f]
 const js=[
 '',"q('form').onsubmit=e=>{e.preventDefault();q('output').textContent=q('input').value}",
 '','','','','',"q('button').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}",
 "q('button').onclick=()=>q('dialog').showModal()",'','',
 "q('button').onclick=async()=>{try{await navigator.clipboard.writeText(q('p').innerText);q('output').textContent='Copiado'}catch{q('output').textContent='Selecione o texto para copiar'}}",
 "root.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const o=q('output');o.value=Math.max(0,Number(o.value)+(i?1:-1))})",
 '',"q('button').onclick=()=>q('div').remove()",
 "q('textarea').oninput=e=>q('output').textContent=e.target.value.length+' / '+e.target.maxLength"
 ][f]
 const cls='draw'+f+'x'+n
 const css=`.${cls}{font:16px/1.5 system-ui;color:inherit;max-width:100%;overflow-wrap:anywhere}
.${cls} :is(button,select,input:not([type=checkbox],[type=radio]),textarea,summary){font:inherit;color:inherit;background:transparent;border:1px solid;border-radius:var(--radius,8px);padding:10px;box-sizing:border-box;max-width:100%;min-height:46px;cursor:pointer}
.${cls} textarea,.${cls} select,.${cls} input:not([type=checkbox],[type=radio]){width:100%;display:block}
.${cls} option{color:#222;background:white}
.${cls} [aria-pressed=true]{background:var(--accent,#174d41);color:var(--bg,white)}
.${cls} svg{vertical-align:middle}
.${cls} label{display:block;padding:10px 0}
.${cls} fieldset{min-width:0}
.${cls} dialog{max-width:min(80vw,400px)}
.${cls} :focus-visible{outline:3px solid currentColor;outline-offset:3px}`
 return `<section class="${cls}"><style>${css}</style>${html}${js?'<script>{const root=document.currentScript.parentElement,q=s=>root.querySelector(s);'+js+'}<\/script>':''}</section>`
}
const families=['Campo','Formulário','Seletor','Alternativas','Interruptor','Expansor','Botão ícone','Botão alternável','Diálogo','Progresso','Medidor','Texto copiável','Contador','Seleção múltipla','Aviso','Editor limitado']
function labelFor(f,n){
 return [Object.keys(fields)[n],Object.keys(fields)[n],options[n],options[n],actions[n],blocks[n],iconNames[n],actions[n],blocks[n],'Passo '+(n+1),'Nível '+(n+1),blocks[n],['Itens','Pessoas','Horas','Dias','Séries','Páginas','Unidades','Ingressos','Etapas','Vagas'][n],options[n],actions[n],blocks[n]][f]
}
const charts=['Colunas','Barras','Linha','Área','Dispersão','Pirulitos','Degraus','Anel','Radar','Bolhas','Mapa de calor','Matriz','Arcos','Desvios','Raio','Setores']
const series=['Leituras','Visitas','Pedidos','Minutos','Distâncias','Pontos','Tarefas','Revisões','Entregas','Sessões']
function chart(f,n,data=Array.from({length:8},(_,j)=>10+((n+3)*(j+7)*17+j*j*5)%90)){
 const d=data.map(v=>Math.min(100,Math.max(0,Number(v)||0)))
 const pts=d.map((v,j)=>[20+j*40,165-v*1.4])
 const sum=d.reduce((a,b)=>a+b,0)||1
 const polar=(a,r)=>[160+Math.sin(a)*r,90-Math.cos(a)*r]
 const pie=d.map((v,j)=>d.slice(0,j).reduce((a,b)=>a+b,0)/sum)
 const el=(tag,a)=>'<'+tag+' '+a+'/>'
 const line=(a,b)=>el('line',`x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="currentColor" stroke-width="3"`)
 const circle=(x,y,r)=>el('circle',`cx="${x}" cy="${y}" r="${r}"`)
 const rect=(x,y,w,h,opacity=1)=>el('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="3" opacity="${opacity}"`)
 const many=fn=>d.map((v,j)=>fn(v,j,...pts[j])).join('')
 const path=(s,fill='none')=>el('path',`d="${s}" stroke="currentColor" stroke-width="3" fill="${fill}"`)
 const graphic=[
 ()=>many((v,j,x,y)=>rect(x-13,y,26,165-y)),
 ()=>many((v,j)=>rect(5,5+j*22,v*3,15)),
 ()=>path('M'+pts.join(' L'))+many((v,j,x,y)=>circle(x,y,5)),
 ()=>path('M20 165 L'+pts.join(' L')+' L300 165Z','currentColor'),
 ()=>many((v,j,x,y)=>circle(x,y,7)),
 ()=>many((v,j,x,y)=>line([x,165],[x,y])+circle(x,y,7)),
 ()=>path('M20 165'+many((v,j,x,y)=>' H'+x+' V'+y)+' H318'),
 ()=>many((v,j)=>el('circle',`cx="160" cy="90" r="68" fill="none" stroke="currentColor" opacity="${.3+j*.09}" stroke-width="30" pathLength="100" stroke-dasharray="${Math.max(0,100*v/sum-.6)} 100" stroke-dashoffset="${-100*pie[j]}"`)),
 ()=>path('M'+d.map((v,j)=>polar(j*Math.PI/4,v*.84)).join(' L')+'Z')+many((v,j)=>line([160,90],polar(j*Math.PI/4,85))),
 ()=>many((v,j,x,y)=>circle(x,30+y*.7,Math.sqrt(v)*1.85)),
 ()=>many((v,j)=>rect(3+j%4*80,3+Math.floor(j/4)*90,74,84,.1+v*.009)),
 ()=>many((v,j,x)=>Array.from({length:10},(_,k)=>'<g opacity="'+(k*10<v?1:.12)+'">'+circle(x,168-17*k,6)+'</g>').join('')),
 ()=>many((v,j)=>el('circle',`cx="160" cy="90" r="${12+j*10}" fill="none" stroke="currentColor" stroke-width="6" pathLength="100" stroke-dasharray="${v} 100"`)),
 ()=>line([0,95],[320,95])+many((v,j,x,y)=>rect(x-11,Math.min(y,95),22,Math.abs(y-95))),
 ()=>many((v,j)=>line([160,90],polar(j*Math.PI/4,v*.85))+circle(...polar(j*Math.PI/4,v*.85),4)),
 ()=>many((v,j)=>'<g opacity="'+(.3+j*.09)+'">'+path('M160 90 L'+polar(pie[j]*Math.PI*2,80)+' A80 80 0 '+(v/sum>.5?1:0)+' 1 '+polar((pie[j]+v/sum)*Math.PI*2,80)+'Z','currentColor')+'</g>')
 ][f]()
 return `<figure style="margin:0;font:16px system-ui;max-width:500px"><figcaption>${series[n]} · ${charts[f]}</figcaption><svg aria-hidden="true" viewBox="0 0 320 180" fill="currentColor" width="100%">${graphic}</svg><details><summary>Ver valores</summary><ol>${d.map(x=>'<li>'+x+'</li>').join('')}</ol></details></figure>`
}
