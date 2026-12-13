import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
function texture(fabric) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 512
  const g = c.getContext('2d'),
    px = g.createImageData(512, 512)
  let seed = 43
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 512; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0
      const v = (seed >>> 0) / 4294967296,
        d = 4 * (512 * y + x)
      const w = fabric
        ? 186 + 31 * Math.sin(x * 1.57) * Math.sin(y * 1.57) + v * 38
        : 196 +
          Math.sin(y * 0.45 + Math.sin(x * 0.017) * 3 + Math.sin(y * 0.13)) *
            21 +
          v * 29
      px.data.set([w, w, w, 255], d)
    }
  g.putImageData(px, 0, 0)
  const tex = new T.CanvasTexture(c)
  tex.wrapT = tex.wrapS = T.RepeatWrapping
  tex.repeat.set(fabric ? 2 : 1, fabric ? 2 : 1)
  return tex
}
export function construct(canvas, house) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene(),
    model = new T.Group(),
    roof = new T.Group()
  scene.add(model)
  model.add(roof)
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 100)
  const light = new T.DirectionalLight(0xfff1d9, 2.45)
  light.castShadow = true
  light.shadow.mapSize.set(1024, 1024)
  Object.assign(light.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 0.1,
    far: 36,
  })
  light.shadow.bias = -0.00036
  light.shadow.normalBias = 0.013
  light.shadow.radius = 4
  scene.add(new T.HemisphereLight(0xfff9ed, 0xffe8d8, 1.26), light)
  const rim = new T.DirectionalLight(0xfff8e7, 1.08)
  rim.position.set(3, 6, -6)
  scene.add(rim)
  const surface = (color, options = {}) =>
    new T.MeshStandardMaterial({ color, roughness: 0.8, ...options })
  const weave = texture(true),
    grain = texture(false)
  const wood = surface('#95532c', {
    map: grain,
    bumpMap: grain,
    bumpScale: 0.11,
  })
  const cloth = surface('#bd5031', {
    map: weave,
    bumpMap: weave,
    bumpScale: 0.18,
  })
  const brass = surface('#c7984d', { metalness: 0.46, roughness: 0.4 })
  const cream = surface('#eee2ca'),
    slate = surface('#283935')
  function add(geo, mat, x, y, z, group = model) {
    const mesh = new T.Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    group.add(mesh)
    return mesh
  }
  function block(mat, x, y, z, w, h, d, r = 0, g = model) {
    return add(
      r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d),
      mat,
      x,
      y,
      z,
      g,
    )
  }
  function rod(mat, start, end, r, r2 = r) {
    const u = new T.Vector3(...start),
      v = new T.Vector3(...end),
      vec = v.clone().sub(u)
    const mesh = add(
      new T.CylinderGeometry(r2, r, vec.length(), 24),
      mat,
      ...u.lerp(v, 0.5).toArray(),
    )
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vec.normalize())
  }
  const floor = add(
    new T.PlaneGeometry(80, 80),
    new T.ShadowMaterial({ opacity: 0.115 }),
    0,
    -0.012,
    0,
    scene,
  )
  floor.rotation.x = -Math.PI / 2
  floor.castShadow = false
  if (!house) {
    // Estrutura inclinada, travessas, encaixes, ferragens e dois gomos estofados.
    for (const s of [-1, 1]) {
      const x = s * 1.24
      rod(wood, [x, 0, 1.03], [x, 1.94, 0.74], 0.069, 0.113)
      rod(wood, [x, 0, -1.13], [x, 1.95, -0.67], 0.069, 0.114)
      rod(wood, [x, 1.02, -0.58], [x, 2.84, -1.14], 0.093, 0.075)
      block(wood, x, 1.91, 0.02, 0.258, 0.17, 2.36, 0.08).rotation.x = -0.025
      block(wood, x, 1.015, 0, 0.197, 0.206, 2.17, 0.05).rotation.x = -0.092
      for (const z of [-0.71, 0.78])
        rod(brass, [x, 1.013, z], [x + s * 0.118, 1.013, z], 0.045)
      for (let j = 0; j < 8; j++) {
        const z = -0.61 + j * 0.172
        rod(wood, [x, 1.01, z], [x, 1.9, z - 0.04], 0.025)
      }
    }
    for (let j = 0; j < 10; j++)
      block(
        wood,
        0,
        0.995 + j * 0.017,
        -0.9 + j * 0.201,
        2.5,
        0.126,
        0.135,
        0.025,
      )
    for (let j = 0; j < 8; j++)
      block(
        wood,
        0,
        1.28 + j * 0.21,
        -0.73 - j * 0.064,
        2.54,
        0.14,
        0.084,
        0.024,
      )
    const pillow = block(cloth, 0, 1.34, 0.093, 2.28, 0.516, 2.02, 0.24)
    pillow.rotation.x = -0.088
    const back = block(cloth, 0, 2.206, -0.735, 2.294, 1.73, 0.54, 0.26)
    back.rotation.x = -0.296
    for (let j = -2; j <= 2; j++) {
      const seam = block(
        cloth,
        j * 0.425,
        2.196,
        -0.508,
        0.439,
        1.575,
        0.196,
        0.095,
      )
      seam.rotation.x = -0.296
    }
    for (const z of [0.928, -0.97])
      rod(wood, [-1.24, 0.68, z], [1.24, 0.68, z], 0.065)
    for (const s of [-1, 1])
      rod(wood, [s * 1.24, 0.68, -0.97], [s * 1.24, 0.68, 0.928], 0.054)
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d'),
      shade = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    shade.addColorStop(0, '#30160747')
    shade.addColorStop(1, '#30160700')
    g.fillStyle = shade
    g.fillRect(0, 0, 128, 128)
    const shadow = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
    })
    function contact(x, z, s) {
      const patch = add(new T.PlaneGeometry(s, s), shadow, x, 0, z)
      patch.rotation.x = -Math.PI / 2
      patch.castShadow = patch.receiveShadow = false
    }
    contact(0, 0, 4.22)
    for (const x of [-1.24, 1.24])
      for (const z of [-1.13, 1.03]) contact(x, z, 0.52)
  } else {
    const lawn = surface('#8e996b'),
      water = surface('#60a7a2'),
      glass = surface('#456b6a', { transparent: true, opacity: 0.43 }),
      sand = surface('#cebb91')
    block(lawn, 0, 0.07, 0, 6.6, 0.22, 5.2, 0.05)
    block(cream, 0, 0.28, -0.37, 5.45, 0.27, 3.1)
    block(water, 0.46, 0.204, 1.84, 3.1, 0.064, 0.97)
    for (let j = 0; j < 9; j++)
      block(cream, -2.21 + j * 0.03, 0.21, 1.28 + j * 0.145, 1.29, 0.084, 0.115)
    for (let j = 0; j < 6; j++)
      block(sand, -1.1 + j * 0.6, 0.22, 1.228, 0.578, 0.066, 0.27)
    block(cream, 0, 1.147, -1.84, 5.45, 1.5, 0.14)
    block(cream, -2.632, 1.1, -0.4, 0.185, 1.43, 2.91)
    block(wood, -0.733, 1.1, -0.56, 0.111, 1.41, 2.704)
    block(wood, -1.72, 0.61, -0.65, 1.43, 0.44, 1.77)
    block(cream, -1.72, 0.85, -0.65, 1.43, 0.2, 1.77, 0.09)
    for (let j = 0; j < 15; j++)
      block(wood, -2.5 + j * 0.112, 1.13, 1.02, 0.059, 1.46, 0.128)
    for (const z of [-1.74, 1])
      for (const x of [-0.64, 1.09, 2.59])
        block(slate, x, 1.116, z, 0.058, 1.426, 0.058)
    block(glass, 0.977, 1.137, 1, 3.24, 1.44, 0.034)
    block(glass, 2.588, 1.137, -0.39, 0.035, 1.44, 2.75)
    block(wood, 0.855, 0.67, -1.39, 2.93, 0.51, 0.63)
    block(cream, 0.384, 0.598, -0.12, 1.261, 0.4, 0.72, 0.11)
    block(cream, 0.384, 0.826, -0.411, 1.261, 0.56, 0.15, 0.065)
    rod(wood, [1.75, 0.42, -0.1], [1.75, 0.87, -0.1], 0.091)
    rod(wood, [1.75, 0.84, -0.1], [1.75, 0.918, -0.1], 0.492)
    block(cream, 0, 1.919, -0.35, 5.88, 0.205, 3.524, 0, roof)
    block(slate, 0, 2.036, -0.35, 5.76, 0.046, 3.45, 0, roof)
    for (let j = 0; j < 14; j++)
      block(wood, 1.6 + j * 0.086, 2.075, -0.64, 0.056, 0.05, 1.677, 0, roof)
    block(cream, -1.264, 2.249, -1.382, 0.613, 0.641, 0.42, 0, roof)
    for (const [x, z, s] of [
      [-2.85, 1.62, 1],
      [2.63, 1.635, 0.76],
      [2.93, 2.13, 0.58],
      [2.91, -1.83, 0.85],
      [-2.87, -1.83, 0.65],
    ]) {
      rod(wood, [x, 0.17, z], [x, 1.326 * s, z], 0.047, 0.025)
      for (let k = 0; k < 5; k++) {
        const tree = add(
          new T.IcosahedronGeometry(0.365 * s, 1),
          surface(['#5b7048', '#7c8f4c', '#85964e', '#405835', '#7e9044'][k]),
          x + 0.172 * Math.sin(3 * k),
          s * (1.235 + k * 0.102),
          z + 0.2 * Math.cos(k * 2),
        )
        tree.rotation.y = k
      }
    }
  }
  // As linhas vêm das mesmas geometrias da maquete e acompanham a câmera.
  const subjects = []
  const draft = new T.MeshBasicMaterial({
    color: 0xf7f2dd,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  })
  const pencil = new T.LineBasicMaterial({ color: 0x243d35 })
  if (house) {
    model.traverse((o) => {
      if (o.isMesh) subjects.push({ mesh: o, surface: o.material })
    })
    for (const item of subjects) {
      const edge = new T.LineSegments(
        new T.EdgesGeometry(item.mesh.geometry, 28),
        pencil,
      )
      edge.visible = false
      item.mesh.add(edge)
      item.edge = edge
    }
  }
  let sketch = false
  function paint(state) {
    if (house && sketch !== state.sketch) {
      sketch = state.sketch
      for (const { mesh, surface, edge } of subjects) {
        mesh.material = sketch ? draft : surface
        edge.visible = sketch
      }
      floor.visible = !sketch
    }

    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const aspect = width / height,
      span = house ? 4.58 : 2.38
    const size = Math.max(span, span / aspect)
    Object.assign(camera, {
      left: -size * aspect,
      right: size * aspect,
      top: size,
      bottom: -size,
    })
    camera.updateProjectionMatrix()
    const t = house ? state.plan / 100 : 0
    camera.position.set(
      0,
      house ? 11 + t * 11 : 6.55,
      house ? 16 * (1 - t) + 0.08 : 18,
    )
    camera.lookAt(0, house ? 1.15 : 1.52, 0)
    model.rotation.y = state.angle
    roof.position.y = t * 2.9
    roof.visible = t < 0.82
    light.position.set(house ? -6 + state.sun * 0.12 : -3.8, house ? 9 : 13, 5)
    if (!house) {
      wood.color.set(state.wood)
      cloth.color.set(state.cloth)
      model.scale.x = state.width / 76
    }
    if (
      canvas.width !== Math.floor(width * renderer.getPixelRatio()) ||
      canvas.height !== Math.floor(height * renderer.getPixelRatio())
    )
      renderer.setSize(width, height, false)
    renderer.render(scene, camera)
  }
  return {
    paint,
    destroy() {
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.map?.dispose()
        o.material?.dispose()
      })
      for (const { surface } of subjects) surface.dispose()
      pencil.dispose()
      draft.dispose()
      weave.dispose()
      grain.dispose()
      light.shadow.dispose()
      renderer.dispose()
    },
  }
}
