import { construct } from './objeto'
import { observatory } from './ceu'
const q = (s) => document.querySelector(s)
const modes = {
  movel: [
    '01   /   Mobiliário',
    'Ninho',
    'Uma poltrona de madeira maciça com encosto em gomos e assento largo.',
    'Personalizar',
    'Seu acabamento',
    'Configuração ilustrativa. A largura muda na prévia. A altura e a profundidade permanecem fixas.',
  ],
  casa: [
    '02   /   Arquitetura',
    'Pátio 08',
    'Uma casa compacta entre o jardim e o espelho d’água. Veja como a luz atravessa os brises.',
    'Estudar a planta',
    'Luz e volume',
    'Estudo conceitual. Ao chegar à planta, a cobertura sai de cena. O sol é ilustrativo, sem cálculo de posição geográfica.',
  ],
  ceu: [
    '03   /   Observatório',
    'Umbra',
    'Pinte o céu com o dedo para revelar a tarde. Mude a luz para acompanhar o eclipse.',
    'Mudar a luz',
    'O céu muda',
    'Ilustração de um observatório fictício. A sombra sobre o disco solar marca a passagem para a noite nesta composição artística.',
  ],
}
const stage = q('#stage'),
  controls = q('#controls'),
  reduced = matchMedia('(prefers-reduced-motion:reduce)')
let scene,
  mode,
  state,
  start,
  drag = false,
  offset = 0,
  frame
const labels = {}
let automatic = true

function change(key, val) {
  state[key] = val
  if (key === 'plan' || key === 'phase') automatic = false
  update()
}
function choices(name, key, values) {
  const field = document.createElement('fieldset')
  field.className = 'choices'
  field.innerHTML = '<legend>' + name + '</legend>'
  labels[key] = Object.fromEntries(values.map(([label, v]) => [v, label]))
  for (const [label, value] of values) {
    const b = document.createElement('button')
    b.textContent = label
    if (String(value).startsWith('#')) {
      const sample = document.createElement('i')
      sample.style.background = value
      b.prepend(sample)
    }
    b.dataset.key = key
    b.value = value
    b.onclick = () => change(key, value)
    field.append(b)
  }
  controls.append(field)
}
function slider(label, key, max) {
  const l = document.createElement('label')
  l.textContent = label
  const input = document.createElement('input')
  input.type = 'range'
  input.min = 0
  input.max = max
  input.value = state[key]
  input.dataset.key = key
  input.oninput = () => change(key, +input.value)
  l.append(input)
  controls.append(l)
}
function fallback() {
  stage.innerHTML =
    '<svg viewBox="0 0 600 520" role="img" aria-label="Vista esquemática"></svg>'
  const svg = stage.firstChild
  q('#hint').textContent = 'Vista esquemática'
  controls.querySelector('.sketch')?.remove()
  state.sketch = false
  q('#left').disabled = q('#right').disabled = true
  return {
    paint(s) {
      svg.innerHTML =
        mode === 'casa'
          ? '<g stroke="#233a28" stroke-width="9" fill="none"><path d="M70 398V106H530V398H70ZM261 106V295M261 355V398M65 440H540"/><path stroke="#54899b" stroke-width="43" d="M287 457H501"/><path stroke="#a8783e" d="M97 365V249H196V365Z"/></g><rect x="75" y="109" width="448" height="286" fill="#b7bda6" opacity="' +
            (1 - s.plan / 100) +
            '"/><circle cx="' +
            (50 + s.sun * 5) +
            '" cy="51" r="29" fill="#de9446"/>'
          : '<g transform="translate(300 0) scale(' +
            s.width / 76 +
            ' 1)" fill="' +
            s.cloth +
            '" stroke="' +
            s.wood +
            '" stroke-width="18"><rect x="-145" y="75" width="290" height="245" rx="60"/><rect x="-169" y="285" width="338" height="84" rx="34"/><path d="M-175 461L-190 245H-147M175 461L190 245H147" fill="none"/></g>'
    },
    destroy() {},
  }
}
function render() {
  frame = null
  scene?.paint({ ...state, angle: state.angle + offset })
}
function draw() {
  if (frame == null) frame = requestAnimationFrame(render)
}
function update() {
  stage.classList.toggle('drawing', state.sketch)
  if (mode === 'casa') {
    stage.style.setProperty('--sun-x', 24 + state.sun * 0.39 + '%')
    controls.querySelector('[data-key="sun"]').disabled = state.sketch
  }
  for (const b of controls.querySelectorAll('button[data-key]'))
    b.setAttribute('aria-pressed', b.value === String(state[b.dataset.key]))
  for (const el of controls.querySelectorAll('input'))
    el.value = state[el.dataset.key]
  q('output').textContent =
    mode === 'movel'
      ? [
          labels.wood[state.wood],
          labels.cloth[state.cloth],
          state.width + ' × 82 × 85 cm',
        ].join(' · ')
      : mode === 'casa'
        ? (state.plan >= 82 ? 'Sem cobertura' : 'Com cobertura') +
          ' · Vista ' +
          state.plan +
          '% · Luz ' +
          state.sun +
          '%'
        : 'Noite ' + state.phase + '% · Tarde ' + (100 - state.phase) + '%'
  if (state.sketch) q('output').textContent += ' · Croqui'
  draw()
}
function init() {
  scene?.destroy()
  scene = null
  state = {
    sketch: false,
    angle: mode === 'casa' ? 0.56 : -0.53,
    wood: '#824324',
    cloth: '#c95831',
    width: 76,
    plan: 0,
    sun: 9,
    phase: 100,
    spot: null,
  }
  start = null
  automatic = true
  drag = false
  offset = 0
  controls.replaceChildren()
  stage.replaceChildren()
  const canvas = document.createElement('canvas')
  stage.append(canvas)
  q('#left').disabled = q('#right').disabled = false
  const sky = mode === 'ceu'
  q('#hint').textContent = sky ? 'Tarde e noite' : 'Arraste para girar'
  q('#left').setAttribute(
    'aria-label',
    sky ? 'Mais claro' : 'Girar para a esquerda',
  )
  q('#right').setAttribute(
    'aria-label',
    sky ? 'Mais escuro' : 'Girar para a direita',
  )
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', modes[mode][1])
  if (sky) slider('Intensidade da noite · mover limpa a pintura', 'phase', 100)
  else if (mode === 'casa') {
    slider('Vista da fachada à planta', 'plan', 100)
    slider('Luz da esquerda à direita', 'sun', 100)
    const lines = document.createElement('button')
    lines.className = 'sketch'
    lines.textContent = 'Croqui'
    lines.setAttribute('aria-pressed', 'false')
    lines.onclick = () => {
      state.sketch = !state.sketch
      lines.setAttribute('aria-pressed', state.sketch)
      update()
    }
    controls.append(lines)
  } else {
    choices('Madeira', 'wood', [
      ['Nogueira', '#824324'],
      ['Freijó', '#c28a51'],
      ['Ébano', '#322822'],
    ])
    choices('Tecido', 'cloth', [
      ['Argila', '#c95831'],
      ['Musgo', '#67744e'],
      ['Linho', '#e1cfac'],
      ['Azul', '#345978'],
    ])
    choices('Largura', 'width', [
      ['68 cm', 68],
      ['76 cm', 76],
      ['86 cm', 86],
    ])
  }
  if (sky) scene = observatory(canvas)
  else {
    const lost = () => {
      if (canvas.isConnected) {
        scene?.destroy()
        scene = fallback()
        draw()
      }
    }
    canvas.addEventListener('webglcontextlost', lost)
    if (
      !canvas.getContext('webgl2', {
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    )
      scene = fallback()
    else
      try {
        scene = construct(canvas, mode === 'casa')
      } catch (e) {
        console.warn(e)
        scene = fallback()
      }
  }
  update()
}
function openPage(target) {
  const id = target || location.hash.slice(1) || document.body.dataset.start
  if (!Object.hasOwn(modes, id) && mode) return
  mode = Object.hasOwn(modes, id) ? id : 'movel'
  document.documentElement.dataset.mode = mode
  document.title = modes[mode][1] + ' · Matéria'
  const rows = ['#kind', 'h1', '#sub', '.cta', 'h2', '#note']
  rows.forEach((sel, k) => (q(sel).textContent = modes[mode][k]))
  q('#caption').textContent = modes[mode][1] + '  /  ficha'
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.hash === '#' + mode) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  window.scrollTo({ top: 0, behavior: 'instant' })
  init()
  scroll()
}
stage.onpointerdown = (e) => {
  stage.setPointerCapture(e.pointerId)
  start = e.clientX
  drag = true
  stage.onpointermove(e)
}
stage.onpointermove = (e) => {
  if (mode === 'ceu') {
    const rect = stage.getBoundingClientRect(),
      scale = 920 / Math.min(rect.width, rect.height)
    state.spot = [
      460 + scale * (e.clientX - rect.left - rect.width / 2),
      460 + scale * (e.clientY - rect.top - rect.height / 2),
    ]
    draw()
  } else if (drag) {
    state.angle += (e.clientX - start) * 0.011
    start = e.clientX
    draw()
  }
}
stage.onpointerup =
  stage.onpointercancel =
  stage.onpointerleave =
    () => {
      drag = false
      state.spot = null
      draw()
    }
function turn(sign) {
  if (mode === 'ceu')
    change('phase', Math.max(0, Math.min(100, state.phase + sign * 25)))
  else {
    state.angle += (sign * Math.PI) / 6
    draw()
  }
}
q('#left').onclick = () => turn(-1)
q('#right').onclick = () => turn(1)
q('#reset').onclick = () => {
  init()
  automatic = false
}
q('#save').onclick = () => {
  const a = document.createElement('a')
  a.download = mode + '.txt'
  a.href = URL.createObjectURL(
    new Blob(
      [
        [
          document.title,
          q('#sub').textContent,
          q('output').textContent,
          q('#note').textContent,
        ].join('\n'),
      ],
      { type: 'text/plain;charset=utf-8' },
    ),
  )
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 8000)
}
function scroll() {
  q('.view').classList.toggle(
    'scrolled',
    scrollY > q('.copy').offsetHeight + 35,
  )
  const stop =
    innerWidth > 800 ? innerHeight * 0.83 : q('.copy').offsetHeight + 60
  const x = reduced.matches ? 0 : Math.min(1, Math.max(0, scrollY / stop))
  const t = x * x * (3 - 2 * x)
  offset = t * (mode === 'casa' ? -0.56 : 0.53)
  if (mode === 'casa' && automatic && state.plan !== Math.round(100 * t)) {
    state.plan = Math.round(100 * t)
    update()
  }
  if (mode === 'movel') {
    stage.style.transform =
      'translateY(' +
      -5 * Math.sin(t * Math.PI) +
      '%) scale(' +
      (1 - 0.11 * t) +
      ')'
  } else stage.style.transform = ''
  draw()
}
new ResizeObserver(draw).observe(stage)
addEventListener('scroll', scroll, { passive: true })
addEventListener('hashchange', () => openPage())
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]')
  if (!a) return
  const id = a.hash.slice(1)
  if (Object.hasOwn(modes, id)) {
    if (parent === window && mode !== id) return
    e.preventDefault()
    if (mode !== id) openPage(id)
    else window.scrollTo(0, 0)
  } else {
    e.preventDefault()
    const target = document.getElementById(id)
    target.focus({ preventScroll: true })
    if (id === 'topo') window.scrollTo(0, 0)
    else target.scrollIntoView()
  }
})
reduced.addEventListener('change', scroll)
openPage()
