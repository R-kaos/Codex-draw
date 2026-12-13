const themes = `Órbita|Astronomia|O céu depois das seis|Mapa lunar,Guia das estrelas,Atlas solar|Observar a Lua,Localizar Vênus,Registrar o céu|191d32,f0f0ff,b3bcff
Barro|Cerâmica|Terra nas mãos|Copo de torno,Vaso cinza,Prato esmaltado|Preparar o barro,Modelar a peça,Revisar o esmalte|f9eddb,352015,92331b
Ritmo|Música|Som em movimento|Voz e violão,Sessão de jazz,Percussão|Afinar instrumentos,Ensaiar repertório,Gravar faixa|211827,fff4ea,ffa37e
Trilha|Montanhismo|Além da serra|Rota das águas,Pico ao nascer do sol,Caminho da mata|Conferir a rota,Separar água,Revisar a mochila|eaf0db,152d24,285739
Quadro|Fotografia|Outra luz sobre a cidade|Retrato urbano,Luz natural,Ensaio noturno|Escolher a lente,Medir a luz,Editar seleção|191918,fffbee,ecca62
Ponto|Costura|O avesso do tecido|Molde básico,Bordado à mão,Corte reto|Tirar medidas,Cortar tecido,Finalizar a barra|ffebef,4c152e,93254d
Broto|Jardinagem|Espaço para crescer|Horta de janela,Folhagens,Terrário|Checar umidade,Regar mudas,Revisar a poda|133832,f5ffea,b3ef88
Fio|Eletrotécnica|Do conceito ao circuito|Lei de Ohm,Potência elétrica,Indução|Revisar fórmulas,Simular circuito,Conferir unidades|132239,f7f9ff,79ddff
Grão|Café|Tempo de extração|Coado clássico,Prensa francesa,Café gelado|Pesar os grãos,Ajustar moagem,Registrar tempo|f4e5d1,321b10,803311
Pulso|Corrida|Seu próximo quilômetro|Ritmo constante,Primeiros 5 km,Volta ao parque|Planejar percurso,Conferir distância,Registrar tempo|161c15,f3f9ee,cafa61
Lume|Cinema|A cidade em cena|Curta de estreia,Som direto,Montagem|Fechar roteiro,Revisar cenas,Exportar corte|271714,fff8f3,ffa183
Margem|Literatura|Entre duas páginas|Conto breve,Poesia brasileira,Crônica urbana|Escolher um texto,Ler um capítulo,Anotar impressões|faf6ed,29243c,543495
Planta|Arquitetura|A escala de morar|Casa pátio,Estúdio aberto,Jardim interno|Medir o espaço,Desenhar a planta,Revisar iluminação|eeeeeb,242520,434f2e
Maré|Viagens|Uma costa para descobrir|Ilhas do sul,Costa verde,Vila de pesca|Escolher destino,Montar roteiro,Conferir bagagem|e6f5fa,0e2b49,005a82
Massa|Panificação|Tudo começa no fermento|Pão de campo,Focaccia,Brioche|Pesar farinha,Preparar a massa,Conferir fermentação|ffefcc,472013,903212
Eixo|Ciclismo|De volta à estrada|Giro urbano,Subida longa,Pedal em grupo|Conferir pneus,Escolher caminho,Registrar pedal|192129,effaff,71eddd
Forma|Design|A ordem das coisas|Grade editorial,Cor aplicada,Tipografia|Mapear conteúdo,Comparar layouts,Testar leitura|f3f2ff,191638,3c30ad`.split('\n').map(line=>{
 const [brand,area,title,items,tasks,colors]=line.split('|')
 return {brand,area,title,items:items.split(','),tasks:tasks.split(','),colors:colors.split(',').map(c=>'#'+c)}
})
const scales=['Editorial','Compacto','Expositivo']
function tokens(i,v){
 const [bg,ink,accent]=themes[i].colors
 const unit=[6,4,8][v]
 return {bg,ink,accent,display:['Georgia,serif','system-ui','Arial,sans-serif'][v],
 weight:[400,650,800][v],radius:[2,10,24][v]+'px',gap:unit*3+'px',
 measure:[62,54,46][v]+'ch',speed:[320,160,240][v]+'ms',target:[48,44,52][v]+'px',
 space:[1,2,3,4,6,8].map(n=>n*unit+'px'),type:[[16,21,34,55],[16,18,24,36],[18,24,40,64]][v]}
}
function vars(obj){return Object.entries(obj).map(([k,v])=>'--'+k+':'+v).join(';')}
function artwork(i,variant=0){
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const forms=[
 ()=>repeat(25,k=>`<ellipse rx="137" ry="61" transform="rotate(${k*7+variant*13})"/>`),
 ()=>repeat(24,k=>`<rect x="-82" y="-82" width="164" height="164" rx="${k}" transform="rotate(${k*4}) scale(${1.3-k*.045})"/>`),
 ()=>repeat(22,k=>`<circle r="${12+k*4}" cx="${k*2}" transform="rotate(${k*13})"/>`),
 ()=>repeat(30,k=>`<path d="M-170 ${k*7-105} Q-60 ${220-k*12} 0 0 T170 ${k*7-105}"/>`),
 ()=>repeat(18,k=>`<ellipse rx="36" ry="71" cy="-68" transform="rotate(${k*20})"/>`),
 ()=>repeat(24,k=>`<path d="M0 -130L112 65H-112Z" transform="rotate(${k*5}) scale(${1-k*.033})"/>`)]
 return `<svg viewBox="-160 -150 320 300" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(${i*11+variant*17})">${forms[(i+variant)%forms.length]()}</g></svg>`
}
