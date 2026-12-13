import { useState, useLayoutEffect, useRef } from 'react'
import { useScroll } from '../src/motion'
import { planet } from './arte'
import Particles from './bits/Particles'
import { Title, Action, Arrows } from './shared'
const worlds = [
  ['Aster', 'Dunas de cobre cobrem o hemisfério sul.', 'Cobre', '#ffab72', 29, 4, 2],
  ['Névoa', 'A luz atravessa um oceano de cristais suspensos.', 'Gelo', '#93eada', 18, 7, 3],
  ['Íris', 'Tempestades de poeira riscam a atmosfera.', 'Quartzo', '#e1b4ff', 45, 11, 1],
]
function orbit(g, q) {
  g.to(q('.globe'), {
    rotate: 18,
    yPercent: 10,
    ease: 'none',
    scrollTrigger: { trigger: q('.space')[0], start: 'top top', end: 'bottom top', scrub: true },
  })
  g.from(q('.measure'), {
    scaleX: 0,
    transformOrigin: 'left',
    duration: 0.85,
    stagger: 0.1,
    scrollTrigger: { trigger: q('.compare')[0], start: 'top 87%' },
  })
}
export function Sky({ mode, tools }) {
  const [id, set] = useState(0),
    root = useRef(),
    surface = useRef()
  const [name, caption, , accent] = worlds[id]
  const [unit, choose] = useState(4)
  useScroll(mode, root, orbit)
  useLayoutEffect(() => {
    planet(surface.current, id)
  }, [id])
  useLayoutEffect(() => {
    if (!mode.active) return
    const tween = surface.current.animate(
      [
        { transform: 'rotate(-28deg) scale(.92)', opacity: 0.45 },
        { transform: 'rotate(-20deg)', opacity: 1 },
      ],
      { duration: 680, easing: 'cubic-bezier(.2,.8,.24,1)' },
    )
    return () => tween.cancel()
  }, [id, mode.active])
  return (
    <div ref={root} style={{ '--accent': accent }}>
      <section className="space">
        <div className="dust" aria-hidden="true">
          {mode.active && (
            <Particles
              particleCount={mode.fine ? 260 : 85}
              particleBaseSize={61}
              moveParticlesOnHover={false}
              opacity={0.85}
              pixelRatio={1}
              clickBurst={false}
              intro={false}
              speed={0.06}
            />
          )}
        </div>
        <header>
          <strong className="brand">
            <i />
            Órbita
          </strong>
          <a href="#dados">Comparar ↓</a>
          {tools}
        </header>
        <div className="globe">
          <canvas ref={surface} aria-label={'Superfície de ' + name} role="img" />
        </div>
        <div className="skyIntro">
          <small>ATLAS DE FICÇÃO / 0{id + 1}</small>
          <div aria-live="polite">
            <Title mode={mode} name={name} />
            <p>{caption}</p>
          </div>
          <Action mode={mode}>
            <a href="#dados" className="pill">
              Comparar mundos ↓
            </a>
          </Action>
        </div>
        <div className="row foot">
          <Arrows go={(n) => set((id + n + 3) % 3)} label="mundo" />
          <small>0{id + 1} / 03</small>
        </div>
      </section>
      <section className="under compare" id="dados">
        <small>DADOS IMAGINÁRIOS</small>
        <h2>Três mundos.</h2>
        <div className="options">
          {['Dia (horas)', 'Raio (mil km)', 'Luas'].map((s, i) => (
            <button key={s} aria-pressed={unit === i + 4} onClick={() => choose(i + 4)}>
              {s}
            </button>
          ))}
        </div>
        {worlds.map((w, i) => (
          <button
            className="world"
            key={w[0]}
            onClick={() => {
              set(i)
              window.scrollTo(0, 0)
            }}
          >
            <div className="row">
              {w[0]} ↗<b>{w[unit]}</b>
            </div>
            <div
              className="measure"
              style={{
                width: (w[unit] / Math.max(...worlds.map((a) => a[unit]))) * 100 + '%',
                background: w[3],
              }}
            />
          </button>
        ))}
      </section>
    </div>
  )
}
