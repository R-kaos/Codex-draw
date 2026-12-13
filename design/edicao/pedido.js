// O texto fica no dispositivo. Uma analogia orienta o projeto sem transformar
// o nome e a finalidade do exemplo em requisitos do novo produto.
let chosen=null
const request=$('#idea')
function adapted(route,kind,prompt){
 const context=kind===1?'aplicativo':'site'
 const brand=$('#brand').value.trim()
 const source=prompt.split('\n\n').slice(1).join('\n\n')
 return [
  'Pedido original\n'+chosen.text,
  'Crie um '+context+' em português'+(brand?' para '+brand:'')+'. '+route.guide+' Priorize as restrições do pedido. Não invente depoimentos, preços, agenda disponível ou integrações reais.',
  'Referência para adaptar\n'+labels[kind][rows[pos]]+'. Reaproveite somente as decisões úteis à tarefa. Substitua nomes, textos, dados, controles e exemplos abaixo pelos do pedido. Proponha uma alternativa com hierarquia diferente antes de decidir.',
  source,
 ].join('\n\n')
}
function chooseIdea(){
 chosen=null
 const original=request.value.trim()
 const norm=' '+normal(original).replace(/[^a-z0-9]+/g,' ').trim()+' '
 const clean=norm.replace(/ (?:sem|exceto|nao quero|nao inclua) (?:uma? |o |a )?[a-z0-9]+(?= )/g,' ')
 const match=library.routes.filter(r=>r.terms.some(t=>clean.includes(' '+normal(t)+' ')))
 const isApp=/ (app|aplicativo|android|ios) /.test(clean)&&!/( site | pagina | web | landing page )/.test(clean)
 const list=$('#suggest')
 list.replaceChildren()
 if(!match.length){
  list.textContent='Tente uma atividade, como barbearia, cinema, marcenaria ou estudos.'
  return
 }
 for(const route of match.slice(0,3)){
  const note=document.createElement('p')
  note.textContent=route.guide
  list.append(note)
  const kind=isApp?1:0
  for(const n of (isApp?[route.app]:route.sites)){
   list.append(btn('Adaptar · '+labels[kind][n-1],()=>{
     openArea(kind,n-1)
     chosen={route,text:original}
     $('#brief').open=true
     $('#advisor').open=false
     renderBrief()
     $('#brand').focus({preventScroll:true})
     $('#brief').scrollIntoView({block:'nearest'})
   }))
  }
  if(library.materialApp&&route.scene&&!isApp&&!/( sem | nao | estatic[oa] | leve | reduzido )/.test(norm)){
   const which=['movel','casa','ceu'].indexOf(route.scene)
   list.append(btn('Explorar · '+['Ninho','Pátio 08','Umbra'][which],()=>{
     openArea(objectIndex,which)
     chosen={route,text:original}
     renderBrief()
     $('#advisor').open=false
     $('#stage').scrollIntoView({block:'nearest'})
   }))
  }
 }
}
$('#advisor form').onsubmit=e=>{e.preventDefault();chooseIdea()}
request.oninput=()=>$('#suggest').replaceChildren()
