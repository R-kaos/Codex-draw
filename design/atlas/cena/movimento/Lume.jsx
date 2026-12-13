import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useScroll } from '../src/motion'
import { works, landscape } from './arte'
import { Action, Title, Arrows } from './shared'

function sequence(g, select) {
  g.to(select('.vista'), {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: select('.exhibit')[0],
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })
  g.from(select('.gallery3d'), {
    y: 34,
    duration: 0.68,
    ease: 'power2.out',
    scrollTrigger: { trigger: select('.gallery3d')[0], start: 'top 93%' },
  })
}
function Print({ id, hero = false }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const paint = () => {
      const portrait = innerWidth < 700 || innerWidth < innerHeight
      const w = hero ? (portrait ? 820 : 1800) : 640,
        h = hero ? (portrait ? 1380 : 1100) : 860
      if (ref.current.width !== w) landscape(ref.current, id, w, h)
    }
    if (!hero && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            paint()
            observer.disconnect()
          }
        },
        { rootMargin: '64px' },
      )
      observer.observe(ref.current)
      return () => observer.disconnect()
    }
    paint()
    if (!hero) return
    window.addEventListener('resize', paint)
    return () => window.removeEventListener('resize', paint)
  }, [id, hero])
  return (
    <canvas
      style={hero ? undefined : { aspectRatio: '640 / 860' }}
      ref={ref}
      role="img"
      aria-label={works[id][1]}
    />
  )
}
function download(id) {
  const c = document.createElement('canvas')
  landscape(c, id, 1600, 2200)
  c.toBlob((blob) => {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = works[id][0] + '.png'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 10000)
  })
}
export function Gallery({ mode, tools }) {
  const [id, set] = useState(0),
    root = useRef(),
    stage = useRef(),
    start = useRef(),
    dialog = useRef()
  const [name, caption, palette] = works[id]
  useScroll(mode, root, sequence)
  useLayoutEffect(() => {
    if (!mode.active) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      const el = stage.current
      tl.from(el, { scale: 1.055, duration: 1.15, ease: 'power3.out' })
      if (mode.enhanced) {
        tl.set(el, { filter: 'url(#ink)' }, 0)
        tl.fromTo(
          '#ripple',
          { attr: { scale: 26 } },
          { attr: { scale: 0 }, duration: 0.66, ease: 'power2.out' },
          0,
        )
        tl.set(el, { clearProps: 'filter' }, 0.69)
      }
    }, root)
    return () => ctx.revert()
  }, [id, mode.active, mode.enhanced])
  const go = (n) => set((old) => (old + n + works.length) % works.length)
  function swipe(e) {
    const p = e.changedTouches[0],
      a = start.current
    if (a && Math.abs(p.clientX - a.clientX) > 60 && Math.abs(p.clientY - a.clientY) < 35)
      go(p.clientX < a.clientX ? 1 : -1)
    start.current = null
  }
  const touch = {
    onTouchStart: (e) => {
      start.current = e.touches.length === 1 ? e.touches[0] : null
    },
    onTouchEnd: swipe,
  }
  return (
    <div ref={root}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="ink">
          <feTurbulence baseFrequency=".012 .034" numOctaves="2" result="noise" />
          <feDisplacementMap
            id="ripple"
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <section className="exhibit" id="inicio" {...touch}>
        <div className="vista">
          <div ref={stage}>
            <Print hero key={id} id={id} />
          </div>
        </div>
        <header>
          <strong className="brand">
            <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <path
                  key={i}
                  transform={'rotate(' + i * 22.5 + ' 20 20)'}
                  d="M20 1L21 15H19Z"
                  fill="currentColor"
                />
              ))}
            </svg>
            Lume
          </strong>
          <a href="#colecao">Acervo ↓</a>
          {tools}
        </header>
        <div className="legend">
          <small>PAISAGENS INVENTADAS</small>
          <div aria-live="polite">
            <Title mode={mode} name={name} />
            <p>{caption}</p>
          </div>
          <Action mode={mode}>
            <button className="pill" onClick={() => dialog.current.showModal()}>
              Ver gravura{' '}
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 17L17 3M4 3H17V16" />
              </svg>
            </button>
          </Action>
        </div>
        <div className="foot row">
          <div className="counter">
            0{id + 1}
            <i style={{ '--p': (100 * (id + 1)) / 3 + '%' }} />
            03
          </div>
          <Arrows go={go} label="gravura" />
        </div>
      </section>
      <section id="colecao" className="under">
        <small>LUME / SÉRIE 01</small>
        <h2>Acervo</h2>
        <div className="gallery3d" {...touch}>
          {works.map(([title], i) => (
            <button
              key={title}
              aria-label={title}
              aria-pressed={i === id}
              style={{ '--slot': ((i - id + 4) % 3) - 1 }}
              onClick={() => {
                if (i === id) dialog.current.showModal()
                else set(i)
              }}
            >
              <Print id={i} />
            </button>
          ))}
        </div>
        <div className="row">
          <b aria-live="polite">{name}</b>
          <Arrows go={go} label="acervo" />
        </div>
        <button onClick={() => dialog.current.showModal()}>Abrir ficha e baixar ↓</button>
      </section>
      <dialog ref={dialog} data-lenis-prevent aria-label="Ficha da gravura">
        <div className="sheet">
          <div className="row">
            <small>GRAVURA 0{id + 1} / 03</small>
            <button
              className="circle"
              aria-label="Fechar gravura"
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
          </div>
          <div className="frame">
            <Print key={id} id={id} />
          </div>
          <h2>{name}</h2>
          <p>{palette} · 1600 × 2200 px</p>
          <button className="pill" onClick={() => download(id)}>
            Baixar PNG ↓
          </button>
        </div>
      </dialog>
    </div>
  )
}
