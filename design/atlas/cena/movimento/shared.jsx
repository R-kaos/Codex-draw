import BlurText from './bits/BlurText'
import Magnet from './bits/Magnet'
export function Title({ name, mode }) {
  return (
    <div role="heading" aria-level="1" className="title">
      {mode.active ? (
        <BlurText
          key={name}
          text={name}
          delay={55}
          stepDuration={0.2}
          distance={18}
          blur={7}
          trigger="load"
        />
      ) : (
        name
      )}
    </div>
  )
}
export function Action({ mode, children }) {
  return (
    <Magnet padding={34} maxOffset={5} magnetStrength={5} disabled={!mode.enhanced}>
      {children}
    </Magnet>
  )
}
export function Arrows({ go, label }) {
  return (
    <div className="arrows">
      {[-1, 1].map((i) => (
        <button
          key={i}
          className="circle"
          aria-label={(i < 0 ? 'Anterior' : 'Próximo') + ' · ' + label}
          onClick={() => go(i)}
        >
          <svg
            width="25"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            viewBox="0 0 24 24"
            style={{ transform: i < 0 ? 'rotate(180deg)' : 'none' }}
            aria-hidden="true"
          >
            <path d="M2 12H21M13 4L21 12L13 20" />
          </svg>
        </button>
      ))}
    </div>
  )
}
