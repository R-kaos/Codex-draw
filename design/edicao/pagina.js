const compositions = {
 faixa:'Tipografia à esquerda, ritmo horizontal da ilustração à direita, régua de navegação na base.',
 livro:'Capa editorial com título serifado, gravura na página esquerda e uma linha de leitura.',
 placa:'Manchete compacta, abertura de alto contraste e diagrama sobre uma área plana.',
 tela:'Imagem central como peça em exposição, título e legenda em lados opostos.',
 capa:'Ilustração em grande escala sobre margem assimétrica, título serifado junto à borda inferior.',
 ritmo:'Título condensado em itálico, grande numeração e composição diagonal.',
 planta:'Desenho em grade de precisão com cotas, texto compacto e legenda técnica.',
 janela:'Janela em arco sobre a imagem e título em serifa de baixo peso.',
 pauta:'Título de largura total, descrição curta e arte sob o cabeçalho, como uma folha de registro.',
 cartaz:'Cartaz com tipografia pesada, imagem de abertura à esquerda e rodapé de ação.'
}
function direction(j,brand='',segment=0){
 const {name,title,category,tags,step,style,colors,lead,body,cta,rule}=projects[j]
 const parts=[
  'Crie uma página funcional em português para '+(brand.trim()||name)+'. A tarefa é '+title.toLowerCase()+'. O público procura '+category.toLowerCase()+'. Termos de domínio incluem '+tags+'. Preserve a marca real e seus dados. Identifique simulações e nunca invente clientes ou depoimentos.',
  'Abertura\n'+compositions[style]+' Use “'+lead+'” como manchete inicial e “'+body+'” como texto de apoio. A ação “'+cta+'” deve levar ao controle funcional. '+rule+' Cores sugeridas para fundo, texto e destaque, nessa ordem, '+colors.join(', ')+'. Confirme contraste antes de adotar a paleta.',
  'Interação\n'+step+' A pessoa deve conseguir repetir a operação e corrigir a entrada sem perder os campos válidos. Dê retorno de estado em texto. Preserve uma alternativa por teclado. Salve somente com intenção explícita e explique o que permanece no dispositivo.',
  'Entrega e revisão\nUse uma composição vertical no celular. Verifique a primeira ação, a leitura e o resultado em 320, 390, 768 e 1440 px. Trate movimento reduzido e zoom, sem prender a rolagem. Compare uma captura antes e outra depois de executar a tarefa. Teste com dados extremos, revise texto, foco e recortes. Informe as integrações que continuam simuladas.'
 ]
 return (segment?[parts[0],parts[segment]]:parts).join('\n\n')
}
function edition(j,original){
 const {name,title,category,style,colors:[p,i,a],lead,body,cta,art}=projects[j]
 const logo='<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24"><path d="'+icons[j][1]+'" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/></svg>'
 const cover=`<div class="cover ${style}" id="inicio"><div class="mast">
 <b>${logo}${name}</b><a href="#oficina">${title} ↓</a></div>
 <div class="hero"><div class="head"><span>${category}</span><h1>${lead}</h1></div>
 <figure>${art}</figure>
 <div class="call"><p>${body}</p><a href="#oficina">${cta}<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2V21M4 13L12 21L20 13"/></svg></a></div>
 </div><div class="folio"><span>${name}</span><i></i>${serial(j)} / 102</div></div>`
 const css=library.fonts+library.edcss+`html body{--paper:${p};--ink:${i};--tone:${a}}`
 return original.replace('</head>',()=>'<style>'+css+'</style></head>')
 .replace(/<body>[\s\S]*?<details>/,()=>'<body>'+cover+'<div id="oficina" tabindex="-1"><div class="back"><h2>'+title+'</h2><a href="#inicio">Topo ↑</a></div><details>')
 .replace('</main>', '</main></div>')
}

function appLayout(j){
 const n=j+1
 if([2,6,9,10,11,12,18,41,42,43,44,45,46,47,48].includes(n))return 'revista'
 if([1,3,4,5,7,8,14,23,25,26,27,29,30,32,33,36].includes(n))return 'bancada'
 if([13,15,17,19,20,21,22,24,49,50,51,52].includes(n))return 'agenda'
 return 'indice'
}
function appDirection(j,brand='',segment=0){
 const pair=pairs[j], items=pair.ids.map(k=>projects[k])
 const parts=[
  'Crie um aplicativo de '+pair.title.toLowerCase()+' em português para '+(brand.trim()||pair.brand)+'. '+pair.goal+' Respeite a marca e a plataforma do pedido. Use dados fictícios identificados enquanto as integrações reais estiverem ausentes.',
  'Abertura\n'+pair.layout+'. '+pair.rule+' Mantenha a ação principal visível e a navegação estável com aumento da fonte. '+items[0].rule+' Use o kit '+serial(j)+' como referência de estados e contraste.',
  'Interação\n'+items.map(p=>p.title+' — '+p.step).join('\n')+'\nAo alternar as tarefas, preserve as entradas. Ofereça histórico com pesquisa, edição, exclusão reversível e exportação. Explique quando o armazenamento for temporário.',
  'Entrega e revisão\nTeste cada tarefa por toque e teclado, inclusive a volta da segunda para a primeira. Confira em 320, 390, 768 e 1440 px. Verifique persistência após reabrir, comportamento sem rede, falhas recuperáveis e movimento reduzido.'
 ]
 return (segment?[parts[0],parts[segment]]:parts).join('\n\n')
}

const materialBriefs=[
 ['Ninho','movel','marcenaria','Fundo de linho, título em serifa de baixo contraste e uma única peça em escala ampla. Deixe a textura do tecido diferenciar a superfície da madeira. Faça o produto passar da apresentação à configuração sem desaparecer.','Construa um modelo articulado em partes com três madeiras, quatro tecidos e três larguras. Atualize a vista e a ficha a cada escolha. Ofereça giro horizontal e botões equivalentes. Não use as medidas da demonstração como informação técnica.','Teste as 36 combinações. Verifique o encontro dos encaixes nos extremos de largura e a fidelidade da cor selecionada na ficha.'],
 ['Pátio 08','casa','arquitetura','Contraste uma maquete ortográfica com o céu em arco. Use uma grelha de desenho no modo de linhas. Posicione a legenda junto à mudança de câmera.','Vincule o progresso da rolagem à passagem da fachada à planta. Separe o telhado antes de chegar ao topo. Permita fixar a vista com um controle, mover o sol e gerar um croqui pelas arestas da própria maquete. Explique que a luz é ilustrativa.','Confira a planta com e sem cobertura. Após ajuste manual, a rolagem deve preservar a vista escolhida. Compare o contorno do croqui com o volume.'],
 ['Umbra','ceu','observatório','Enquadre uma paisagem autoral em um campo circular. Dê profundidade por planos de serra, uma silhueta de telescópio e uma faixa de estrelas. Mantenha a leitura fora da área pintável.','Desenhe duas condições de luz em Canvas. Componha uma máscara de pincel com borda difusa que permaneça depois do gesto. Mova a sombra sobre o sol conforme a intensidade da noite. Ofereça controle por teclado e botão para restaurar.','Teste traços horizontais por toque e mouse, inclusive depois de soltar. Confira os extremos da iluminação, a limpeza da pintura e o retorno ao estado inicial.']
]
function sceneDirection(i,brand='',segment=0){
 const [title,_,business,hero,action,test]=materialBriefs[i]
 const parts=[
  'Crie uma experiência web em português para '+(brand.trim()||title)+' no segmento de '+business+'. Adapte identidade, conteúdo, escala e materiais à marca. Mostre uma ação útil na primeira tela e distinga estudos de produtos disponíveis.',
  'Abertura\n'+hero,
  'Interação\n'+action+' Permita baixar um resumo textual e restaurar o estado inicial.',
  'Entrega e revisão\n'+test+' Confira teclado, toque, movimento reduzido e ausência de WebGL em telas estreitas e largas. Quando a cena 3D estiver indisponível, apresente um diagrama e preserve as escolhas em texto.'
 ]
 return (segment?[parts[0],parts[segment]]:parts).join('\n\n')
}
