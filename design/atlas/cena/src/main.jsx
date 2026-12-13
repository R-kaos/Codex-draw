import React,{useRef,useState,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Canvas,useFrame} from '@react-three/fiber'
import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {useThree} from '@react-three/fiber'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {motion} from 'motion/react'
gsap.registerPlugin(ScrollTrigger)
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function Sculpture({model,spin,angle}){
 const g=useRef(),dust=useRef(),{camera,gl}=useThree()
 const points=React.useMemo(()=>Float32Array.from({length:1350},()=>Math.random()*8-4),[])
 useLayoutEffect(()=>{
  const orbit=new OrbitControls(camera,gl.domElement)
  orbit.enableZoom=false;orbit.enablePan=false;orbit.enableDamping=false
  return ()=>orbit.dispose()
 },[camera,gl])
 useFrame((_,dt)=>{
  if(spin&&!document.hidden){
   g.current.rotation.y+=Math.min(dt,.04)*.34
   dust.current.rotation.y+=dt*.06
   const a=dust.current.geometry.attributes.position
   for(let i=0;i<a.count;i++){
    let y=a.getY(i)-dt*(.05+i%9*.017)
    a.setY(i,y< -4?4:y)
   }
   a.needsUpdate=true
  }
 })
 return <>
 <color attach="background" args={['#101619']}/>
 <ambientLight intensity={.55}/>
 <directionalLight position={[3,4,3]} intensity={3.8}/>
 <pointLight position={[-3,1,1]} color="#ffa858" intensity={32}/>
 <pointLight position={[1,-3,1]} color="#7bfaff" intensity={28}/>
 <points ref={dust}><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry><pointsMaterial size={.014} color="#d7fff2"/></points>
 <group rotation={[.2,angle,0]}><group ref={g}>
 {model?<primitive object={model}/>:<mesh><torusKnotGeometry args={[.81,.254,220,28,2,3]}/><meshStandardMaterial color="#b6dad3" metalness={.58} roughness={.24}/></mesh>}
 </group></group></>
}
function Studio(){
 const [model,set]=useState(null),[spin,play]=useState(!reduced),[angle,turn]=useState(0),[note,status]=useState('Modelo autoral • nó toroidal')
 const [gpu,available]=useState(!!document.createElement('canvas').getContext('webgl2'))
 useLayoutEffect(()=>{
  if(reduced)return
  const scroll=new Lenis({autoRaf:true})
  scroll.on('scroll',ScrollTrigger.update)
  const scene=gsap.fromTo('.story',{opacity:.2,y:42},{opacity:1,y:0,scrollTrigger:{trigger:'.story',scrub:true,start:'top bottom',end:'top 62%'}})
  return ()=>{scroll.destroy();scene.scrollTrigger?.kill();scene.kill()}
 },[])
 React.useEffect(()=>()=>{model?.traverse(o=>{o.geometry?.dispose();for(const m of [o.material].flat().filter(Boolean)){Object.values(m).forEach(t=>t?.isTexture&&t.dispose());m.dispose()}})},[model])
 async function load(e){
  const f=e.target.files[0];if(!f)return
  if(f.size>12000000)return status('Limite de 12 MB.')
  try{
   const manager=new THREE.LoadingManager()
   manager.setURLModifier(path=>{if(!/^(blob:|data:)/.test(path))throw Error();return path})
   const {scene}=await new GLTFLoader(manager).parseAsync(await f.arrayBuffer(),'')
   const box=new THREE.Box3().setFromObject(scene),size=box.getSize(new THREE.Vector3()).length()
   if(!size||!Number.isFinite(size))throw Error()
   scene.position.sub(box.getCenter(new THREE.Vector3()))
   const wrapper=new THREE.Group();wrapper.add(scene);wrapper.scale.setScalar(3/size)
   set(wrapper);status(f.name)
  }catch{status('Use GLB ou glTF com recursos incorporados e sem compressão externa.')}
 }
 return <main>
 <header>CD / LAB 05 <a href="#sobre">Sobre a cena ↓</a></header>
 <div className="stage">
 <motion.h1 initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}>Maré de luz</motion.h1>
 {gpu?<Canvas camera={{position:[0,0,5.25],fov:42}} dpr={[1,1.45]} onCreated={({gl})=>gl.domElement.addEventListener('webglcontextlost',()=>available(false))}>
 <Sculpture model={model} spin={spin} angle={angle}/></Canvas>:<p>WebGL 2 indisponível. Estudo de um nó iluminado em cobre e ciano.</p>}
 </div>
 <div className="tools"><button disabled={!gpu} onClick={()=>play(!spin)}>{spin?'Pausar':'Animar'}</button><button disabled={!gpu} onClick={()=>turn(angle+.58)}>Girar</button>
 <label>Modelo local <input type="file" accept=".glb,.gltf" onChange={load}/></label>
 <button onClick={()=>{set(null);turn(0);status('Nó toroidal')}}>Original</button></div>
 <output>{note}</output>
 <section className="story" id="sobre"><small>01 / SUPERFÍCIE</small><h2>Uma curva sem emendas.</h2><p>Arraste para ver como os reflexos das duas luzes se encontram na trama. Para observar outra superfície, abra um arquivo GLB ou glTF autocontido de até 12 MB.</p></section>
 </main>
}
createRoot(document.getElementById('app')).render(<Studio/>)
