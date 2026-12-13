import { useRef, useEffect, useState } from 'react'
import { useScroll } from '../src/motion'
import { Action } from './shared'
const freqs = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25]
const keys = ['A', 'S', 'D', 'F', 'J', 'K', 'L', 'Ç']
const notes = ['Dó', 'Ré', 'Mi', 'Sol', 'Lá', 'Dó', 'Ré', 'Mi']
const tones = ['sine', 'triangle', 'square']
const waves = ['Seno', 'Triângulo', 'Quadrada']
function scene(g, q) {
  g.from(q('.synth'), { rotation: 0, y: 24, duration: 0.85, ease: 'power3.out' })
  g.from(q('.osc'), {
    scaleX: 0.42,
    transformOrigin: 'left',
    ease: 'none',
    scrollTrigger: { trigger: q('.tune')[0], scrub: true, start: 'top 98%', end: 'center 70%' },
  })
}
export function Synth({ mode, tools }) {
  const root = useRef(),
    audio = useRef(),
    timer = useRef(),
    index = useRef(0),
    sequence = useRef([0, 2, 4, 3, 1, 3, 5, 4])
  const [tone, setTone] = useState(1),
    [tempo, setTempo] = useState(108),
    [playing, play] = useState(false),
    [note, setNote] = useState(0),
    [message, status] = useState(''),
    [record, arm] = useState(false)
  const [count, change] = useState(8)
  useScroll(mode, root, scene)
  function init() {
    try {
      audio.current ??= new AudioContext()
      if (audio.current.state === 'suspended')
        audio.current.resume().catch(() => {
          status('Libere o áudio no navegador.')
          play(false)
        })
      return true
    } catch {
      status('Áudio indisponível neste navegador.')
      return false
    }
  }
  function sound(n) {
    if (!init()) return
    const ctx = audio.current,
      now = ctx.currentTime,
      o = ctx.createOscillator(),
      v = ctx.createGain()
    o.frequency.value = freqs[n]
    o.type = tones[tone]
    v.gain.setValueAtTime(0.0001, now)
    v.gain.exponentialRampToValueAtTime(tone === 2 ? 0.057 : 0.125, now + 0.016)
    v.gain.exponentialRampToValueAtTime(0.0001, now + 0.54)
    o.connect(v).connect(ctx.destination)
    o.start()
    o.stop(now + 0.56)
    setNote(n)
    if (record) {
      sequence.current.push(n)
      change(sequence.current.length)
      if (sequence.current.length === 8) {
        arm(false)
        status('Oito notas salvas nesta sessão.')
      }
    }
  }
  useEffect(() => {
    if (!playing) return
    function step() {
      sound(sequence.current[index.current++ % sequence.current.length])
    }
    step()
    timer.current = setInterval(step, 30000 / tempo)
    return () => clearInterval(timer.current)
  }, [playing, tempo, tone])
  useEffect(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || document.querySelector('dialog[open]'))
        return
      const n = keys.indexOf(e.key.toUpperCase())
      if (n !== -1) sound(n)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  useEffect(() => {
    const hide = () => {
      if (document.hidden) play(false)
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      audio.current?.close()
    }
  }, [])
  const line = Array.from({ length: 241 }, (_, x) => {
    const a = Math.sin((x * (note + 3) * Math.PI) / 120)
    return (x ? 'L' : 'M') + x + ',' + (32 - [a, Math.asin(a) * 0.6366, Math.sign(a)][tone] * 22)
  }).join(' ')
  return (
    <div ref={root}>
      <header>
        <strong className="brand">
          <i />
          Estúdio P
        </strong>
        <a href="#timbre">Timbre ↓</a>
        {tools}
      </header>
      <section className="product" id="instrumento">
        <div className="intro">
          <small>INSTRUMENTO DIGITAL / P–08</small>
          <h1>
            Pulso<span>.</span>
          </h1>
          <p>Oito teclas, três timbres. Toque uma nota ou escute a sequência.</p>
          <Action mode={mode}>
            <button
              className="pill"
              disabled={!count}
              onClick={() => {
                if (!playing && !init()) return
                arm(false)
                index.current = 0
                play(!playing)
                status('')
              }}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d={playing ? 'M2 2H14V14H2Z' : 'M3 1L15 8L3 15Z'} />
              </svg>
              {playing ? 'Parar' : 'Ouvir sequência'}
            </button>
          </Action>
        </div>
        <div className="synth">
          <div className="hardware">
            <b>P–08</b>
            <div className="slots" />
            <b>◉</b>
          </div>
          <div className="lcd">
            <div className="row">
              <span>{waves[tone]}</span>
              <span>{freqs[note]} Hz</span>
            </div>
            <svg viewBox="0 0 240 64" aria-hidden="true">
              <path d={line} stroke="currentColor" strokeWidth="1.6" fill="none" />
            </svg>
          </div>
          <div className="pads">
            {notes.map((n, i) => (
              <button
                className={i === note ? 'lit' : ''}
                key={i}
                onClick={() => sound(i)}
                aria-label={n + ' · ' + keys[i]}
              >
                <span>{n}</span>
                {keys[i]}
              </button>
            ))}
          </div>
          <div className="hardware">
            <button
              className="rec"
              disabled={record && !count}
              onClick={() => {
                if (!record) {
                  play(false)
                  sequence.current = []
                  change(0)
                  status('Toque até oito notas.')
                } else status('Sequência salva nesta sessão.')
                arm(!record)
              }}
            >
              {record ? 'Concluir' : '● Gravar'}
            </button>
            <span>{count}/8</span>
            <span>{tempo} BPM</span>
          </div>
        </div>
        <output aria-live="polite">{message}</output>
      </section>
      <section className="under tune" id="timbre">
        <small>CONTROLES / 02</small>
        <h2>Molde o som.</h2>
        <div className="options">
          {waves.map((w, i) => (
            <button key={w} aria-pressed={tone === i} onClick={() => setTone(i)}>
              {w}
            </button>
          ))}
        </div>
        <label>
          Andamento · {tempo} BPM
          <input
            aria-label="Andamento"
            type="range"
            min="60"
            max="180"
            value={tempo}
            onChange={(e) => setTempo(+e.target.value)}
          />
        </label>
        <svg className="osc" viewBox="0 0 240 64" aria-hidden="true">
          <path d={line} stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
        <a
          href="#instrumento"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo(0, 0)
            root.current.querySelector('.pads button').focus({ preventScroll: true })
          }}
        >
          Voltar às teclas ↑
        </a>
      </section>
    </div>
  )
}
