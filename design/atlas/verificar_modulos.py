import base64,json,os,struct,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
dist=base/'dist'
def triangle():
    raw=struct.pack('<9f',-1.,-1.,0.,1.,-1.,0.,0.,1.,0.)
    data=dict(asset=dict(version='2.0'),scenes=[dict(nodes=[0])],nodes=[dict(mesh=0)],
              meshes=[dict(primitives=[dict(attributes=dict(POSITION=0))])],
              buffers=[dict(byteLength=len(raw))],bufferViews=[dict(buffer=0,byteLength=len(raw))],
              accessors=[dict(bufferView=0,componentType=5126,count=3,type='VEC3',min=[-1,-1,0],max=[1,1,0])])
    chunk=json.dumps(data).encode()
    chunk+=b' '*((-len(chunk))%4)
    binary=struct.pack('<4s4I',b'glTF',2,28+len(chunk)+len(raw),len(chunk),0x4e4f534a)+chunk+struct.pack('<II',len(raw),0x004e4942)+raw
    data['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(raw).decode()
    return [('glb',binary),('gltf',json.dumps(data).encode())]

with sync_playwright() as pw, tempfile.TemporaryDirectory() as d:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    if (base/'cena/Mare.html').exists():
        page.goto((base/'cena/Mare.html').as_uri())
        for ext,content in triangle():
            f=Path(d)/('triangle.'+ext)
            f.write_bytes(content)
            page.locator('input').set_input_files(f)
            page.locator('output').filter(has_text=f.name).wait_for()
            page.get_by_text('Original',exact=True).click()
        print('GLB e glTF carregados')
    page.goto((dist/'Atlas.html').as_uri())
    page.evaluate("openArea(2)")
    for n in range(102):
        page.evaluate("""async n=>{
            const url=URL.createObjectURL(new Blob([mini(n)],{type:'text/javascript'}))
            const {default:Tool}=await import(url)
            const obj=new Tool()
            const loaded=new Promise(resolve=>{document.body.append(obj);obj.shadowRoot.querySelector('iframe').onload=resolve})
            await loaded
            if(!obj.shadowRoot.querySelector('iframe').srcdoc.includes(projects[n].title))throw Error('Falha '+n)
            obj.remove();URL.revokeObjectURL(url)
        }""",n)
    page.emulate_media(reduced_motion='no-preference')
    assert page.evaluate("""()=>{
       let paths=new Set()
       for(let i=0;i<102;i++){
        const d=document.createElement('div');d.innerHTML=icon(i);document.body.append(d)
        const path=d.querySelector('path')
        if(!path.getTotalLength()||!path.getAnimations().length)throw Error('SVG '+i)
        paths.add(path.getAttribute('d'));d.remove()
       }
       return paths.size
    }""")==102
    assert not errors,errors[:2]
    print('102 módulos e 102 ícones com animação')
    browser.close()
