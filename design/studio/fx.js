const solids={
 Esfera:'length(p)-.91',
 Cubo:'box(p,vec3(.69))-.08',
 Anel:'length(vec2(length(p.xy)-.72,p.z))-.26',
 Cápsula:'length(vec3(p.x,p.y-clamp(p.y,-.59,.59),p.z))-.48',
 Cristal:'(dot(abs(p),vec3(1.))-1.38)*.57735',
 Cruz:'min(box(p,vec3(.95,.27,.27)),box(p,vec3(.27,.95,.27)))-.065',
 Dupla:'length(vec3(abs(p.x)-.52,p.yz))-.48',
 Moldura:'max(box(p,vec3(.78,.78,.18)),-box(p,vec3(.55,.55,.5)))-.035',
 Onda:'(length(p)-.86+.08*sin(9.*p.y+time)*cos(5.*p.x))*.53',
 Elo:'min(length(vec2(length(p.xy-vec2(.32,0))-.51,p.z)),length(vec2(length(p.xz+vec2(.32,0))-.51,p.y)))-.14'
}
const finishes={
 Cobre:'vec3(1.,.41,.17)*light+vec3(1.,.86,.67)*spec',
 Nácar:'(.6+.39*cos(5.*rim+vec3(0.,2.,4.)+p.y*3.))*light+.38*spec',
 Topografia:'mix(vec3(.06,.26,.28),vec3(.54,1.,.84),smoothstep(.72,.98,sin(40.*p.y+3.*sin(6.*p.x))))*light',
 Porcelana:'vec3(.83,.87,1.)*light+.3*spec+vec3(.22,.1,.03)*rim',
 Eclipse:'vec3(.07,.06,.16)*light+vec3(.4,.64,1.)*pow(rim,1.7)+.64*spec'
}
function shader(shape,material){
 return `precision highp float;
uniform vec2 res;
uniform vec2 angle;
uniform float time;
mat2 rot(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
float box(vec3 x,vec3 b){vec3 d=abs(x)-b;return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.);}
float sdf(vec3 p){
 p.xz=rot(angle.x)*p.xz;p.yz=rot(angle.y)*p.yz;
 return ${solids[shape]};
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
 vec3 ro=vec3(0.,0.,4.),rd=normalize(vec3(uv,-1.32)),p=ro;
 vec3 col=vec3(.018,.024,.038)+.04*max(0.,1.-length(uv));
 for(int j=0;j<72;j++){
  float d=sdf(p);
  if(d<.0015){
   vec2 e=vec2(.002,0.);
   vec3 n=normalize(vec3(sdf(p+e.xyy)-sdf(p-e.xyy),sdf(p+e.yxy)-sdf(p-e.yxy),sdf(p+e.yyx)-sdf(p-e.yyx)));
   vec3 l=normalize(vec3(-.56,.78,.68));
   float rim=1.-clamp(dot(n,-rd),0.,1.);
   float light=.22+.76*max(dot(n,l),0.)+.17*rim;
   float spec=pow(max(dot(reflect(rd,n),l),0.),32.);
   col=${finishes[material]};break;
  }
  p+=rd*d;if(p.z< -2.)break;
 }
 gl_FragColor=vec4(pow(max(col,0.),vec3(.78)),1.);
}`
}
function render(canvas,src){
 const gl=canvas.getContext('webgl',{antialias:false})
 if(!gl)return null
 const pr=gl.createProgram()
 for(const [type,code] of [[gl.VERTEX_SHADER,'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}'],[gl.FRAGMENT_SHADER,src]]){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,code);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(pr,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
 gl.useProgram(pr)
 const buf=gl.createBuffer(),pos=gl.getAttribLocation(pr,'point')
 gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const get=x=>gl.getUniformLocation(pr,x)
 const a=get('angle'),t=get('time')
 gl.uniform2f(get('res'),canvas.width,canvas.height)
 let x=.5,y=.36,id=0,last=0
 function draw(){gl.uniform2f(a,x,y);gl.uniform1f(t,x);gl.drawArrays(gl.TRIANGLES,0,3)}
 function frame(now){
  if(!document.hidden&&now-last>32){x+=.012;draw();last=now}
  id=requestAnimationFrame(frame)
 }
 function stop(){cancelAnimationFrame(id);id=0}
 function turn(){x+=.45;draw()}
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){x+=e.movementX*.012;y+=e.movementY*.012;draw()}}
 draw()
 return {turn,toggle(){if(id)stop();else frame(0);return !!id},dispose(){stop();gl.deleteProgram(pr);gl.deleteBuffer(buf);canvas.onpointermove=canvas.onpointerdown=null}}
}
const moves={
 Subir:'translateY(48px)',Descer:'translateY(-48px)',Direita:'translateX(-70px)',Esquerda:'translateX(70px)',
 Abrir:'scale(.25)',Aproximar:'scale(1.6)',Girar:'rotate(-150deg)',Inclinar:'skewX(40deg)',
 Virar:'perspective(480px) rotateY(88deg)',Dobrar:'perspective(480px) rotateX(-88deg)',
 Esticar:'scaleX(.05)',Expandir:'scaleY(.05)',Diagonal:'translate(-40px,40px)',
 Flutuar:'translateY(30px) rotate(12deg)',Pêndulo:'rotate(-27deg) translateY(-32px)',
 Órbita:'rotate(170deg) translateX(46px)',Espiral:'rotate(320deg) scale(.25)',
 Página:'perspective(440px) translateX(-60px) rotateY(-78deg)',
 Salto:'translateY(-74px) scaleY(1.3)',Pressão:'scale(1.3,.68)',Zoom:'translateY(80px) scale(1.9)'
}
const rhythms=['Suave','Elástico','Saída','Pulso','Retorno']
function motion(k,v){
 const a='opacity:.12;transform:'+moves[k],b='opacity:1;transform:none'
 const frames=[`0%{${a}}100%{${b}}`,`0%{${a}}70%{transform:scale(1.13)}100%{${b}}`,`0%{${b}}100%{${a}}`,`0%,100%{${b}}50%{${a}}`,`0%,100%{${a}}40%,65%{${b}}`]
 const name='draw'+Object.keys(moves).indexOf(k)+'v'+v
 return `@keyframes ${name}{${frames[v]}}
@media(prefers-reduced-motion:no-preference){.${name}{animation:${name} ${[480,720,340,1000,1400][v]}ms cubic-bezier(.2,.65,.28,1) both}}`
}
