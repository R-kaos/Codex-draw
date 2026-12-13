import { createRoot } from 'react-dom/client'
import { useRef, useState, useLayoutEffect, useEffect } from 'react'
import { useMotion } from '../src/motion'
import { Gallery } from './Lume'
import { Synth } from './Pulso'
import { Sky } from './Orbita'
import 'lenis/dist/lenis.css'
import './style.css'

const pages = [
  ['Lume', 'Galeria de gravuras', Gallery],
  ['Pulso', 'Sintetizador de bolso', Synth],
  ['Órbita', 'Mundos imaginários', Sky],
]
function App() {
  const [page, open] = useState(() =>
      Math.max(0, ['#lume', '#pulso', '#orbita'].indexOf(location.hash)),
    ),
    [paused, pause] = useState(false)
  const mode = useMotion(paused),
    menu = useRef(),
    root = useRef()
  const [name, , Page] = pages[page]
  useLayoutEffect(() => {
    document.title = name + ' · Movimento'
    window.scrollTo(0, 0)
    root.current.focus({ preventScroll: true })
  }, [page])
  useEffect(() => {
    const onLink = () => {
      const index = ['#lume', '#pulso', '#orbita'].indexOf(location.hash)
      if (index >= 0) {
        menu.current.close()
        open(index)
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('hashchange', onLink)
    return () => window.removeEventListener('hashchange', onLink)
  }, [])
  useEffect(() => {
    if (!mode.active) return
    const el = root.current
    const show = el.animate(
      [
        { opacity: 0.6, transform: 'translateY(7px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 330, easing: 'ease-out' },
    )
    return () => show.cancel()
  }, [page, mode.active])
  return (
    <main
      ref={root}
      tabIndex={-1}
      className={['lume', 'pulso', 'orbita'][page]}
      data-motion={mode.active}
    >
      <Page
        mode={mode}
        tools={
          <div className="tools">
            {!mode.reduced && !mode.light && (
              <button
                className="toggle"
                title={paused ? 'Ativar efeitos' : 'Pausar efeitos'}
                aria-label={paused ? 'Ativar efeitos' : 'Pausar efeitos'}
                onClick={() => pause(!paused)}
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={paused ? 'M5 3L17 10L5 17Z' : 'M5 3H8V17H5ZM12 3H15V17H12Z'} />
                </svg>
              </button>
            )}
            <button
              className="switch"
              aria-haspopup="dialog"
              onClick={() => menu.current.showModal()}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M0 0h6v6H0zM10 0h6v6h-6zM0 10h6v6H0zM10 10h6v6h-6z" />
              </svg>
              Projetos
            </button>
          </div>
        }
      />
      <dialog
        data-lenis-prevent
        ref={menu}
        aria-label="Selecionar projeto"
        onClick={(e) => {
          if (e.target === menu.current) menu.current.close()
        }}
      >
        <div className="menu">
          <div className="row">
            <small>CODEX-DRAW / 06</small>
            <button aria-label="Fechar" className="circle" onClick={() => menu.current.close()}>
              ×
            </button>
          </div>
          {pages.map(([title, description], i) => (
            <button
              key={title}
              className="pick"
              aria-current={page === i ? 'page' : undefined}
              onClick={() => {
                menu.current.close()
                open(i)
                window.scrollTo(0, 0)
              }}
            >
              <span>0{i + 1}</span>
              <div>
                <b>{title}</b>
                {description}
              </div>
              <span aria-hidden="true">{page === i ? '●' : '↗'}</span>
            </button>
          ))}
          <details>
            <summary>Créditos e licenças</summary>
            <pre>{document.getElementById('creditos').textContent}</pre>
          </details>
        </div>
      </dialog>
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
