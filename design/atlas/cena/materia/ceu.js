// Cenário ficcional em duas camadas. O ponteiro revela a noite por uma máscara suave.
export function observatory(canvas) {
  const n = 920
  canvas.width = canvas.height = n
  const ctx = canvas.getContext('2d')
  function layer(night) {
    const c = document.createElement('canvas')
    c.width = c.height = n
    const g = c.getContext('2d'),
      gradient = g.createLinearGradient(0, 0, 0, 880)
    const colors = night
      ? ['#080e29', '#443882', '#bf6b89']
      : ['#397f9e', '#e6b27c', '#ffe2b0']
    colors.forEach((v, i) => gradient.addColorStop(i / 2, v))
    g.fillStyle = gradient
    g.fillRect(0, 0, n, n)
    let seed = 176
    const rnd = () =>
      ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296
    function disc(x, y, r, fill) {
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fillStyle = fill
      g.fill()
    }
    if (night)
      for (let j = 0; j < 4800; j++) {
        let x = rnd() * n,
          y =
            j < 2100 ? rnd() * 670 : 625 - 0.62 * x + (rnd() + rnd() - 1) * 158
        disc(
          x,
          y,
          rnd() ** 6 * 1.6 + 0.36,
          'rgba(255,252,240,' + (0.25 + rnd() * 0.69) + ')',
        )
      }
    if (!night)
      for (let j = 0; j < 80; j++) {
        g.fillStyle = '#ffefd414'
        g.fillRect(rnd() * 850, 185 + rnd() * 340, rnd() * 295, 1 + 4 * rnd())
      }
    const corona = g.createRadialGradient(511, 325, 115, 511, 325, 314)
    corona.addColorStop(0, '#ffe8aa99')
    corona.addColorStop(0.38, '#ffa86425')
    corona.addColorStop(1, '#fbc37000')
    disc(511, 325, 314, corona)
    disc(511, 325, 123, '#fff3cb')

    for (let j = 0; j < 6; j++) {
      g.fillStyle = (
        night
          ? ['#805483', '#5f436f', '#392d5e', '#211e41', '#181935', '#090e20']
          : ['#cc8968', '#ad7158', '#825445', '#5d4642', '#443838', '#211f29']
      )[j]
      g.beginPath()
      g.moveTo(0, n)
      for (let x = 0; x <= n; x++)
        g.lineTo(
          x,
          527 +
            j * 51 +
            55 * Math.sin(x / 174 + j) +
            34 * Math.sin(x / 60 + j * 32) +
            9 * Math.cos(x / 21) +
            rnd() * 8,
        )
      g.lineTo(n, n)
      g.fill()
    }
    const dark = '#0a1020'
    disc(318, 624, 92, dark)
    g.fillStyle = dark
    g.fillRect(226, 624, 184, 116)
    g.save()
    g.translate(318, 624)
    g.rotate(-0.83)
    g.fillRect(0, -18, 181, 36)
    g.fillRect(172, -24, 16, 48)
    g.restore()
    g.fillRect(211, 616, 216, 16)
    for (let j = 0; j < 7; j++) {
      g.fillStyle = night && j % 3 ? '#f8bd6e' : '#4a3e48'
      g.fillRect(240 + j * 24, 657, 11, 27)
    }
    g.fillStyle = dark
    g.beginPath()
    g.moveTo(0, 830)
    g.lineTo(190, 705)
    g.lineTo(422, 701)
    g.lineTo(729, 920)
    g.lineTo(0, 920)
    g.fill()
    for (let j = 0; j < 100; j++) {
      const x = 370 + rnd() * 480,
        y = 686 + (x - 370) * 0.744
      g.beginPath()
      g.moveTo(x - 14, y)
      g.lineTo(x + 14, y)
      g.lineTo(x, y - rnd() * 89)
      g.fill()
    }
    const im = g.getImageData(0, 0, n, n)
    for (let j = 0; j < im.data.length; j += 4) {
      const v = (rnd() - 0.5) * 30
      for (let k = 0; k < 3; k++) im.data[j + k] += v
    }
    g.putImageData(im, 0, 0)
    return c
  }
  const day = layer(false),
    night = layer(true)
  const ink = document.createElement('canvas'),
    reveal = document.createElement('canvas')
  ink.width = ink.height = reveal.width = reveal.height = n
  const brush = ink.getContext('2d'),
    r = reveal.getContext('2d')
  let last, previous
  function moon(c, t) {
    if (!t) return
    c.save()
    c.beginPath()
    c.arc(511, 325, 123, 0, Math.PI * 2)
    c.clip()
    c.fillStyle = '#0e1532'
    c.beginPath()
    c.arc(267 + 252 * t, 362 - 44 * t, 119, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
  function dab(x, y) {
    const shade = brush.createRadialGradient(x, y, 52, x, y, 119)
    shade.addColorStop(0, '#fff')
    shade.addColorStop(0.66, '#ffffffb0')
    shade.addColorStop(1, '#ffffff00')
    brush.fillStyle = shade
    brush.fillRect(x - 120, y - 120, 240, 240)
  }
  return {
    paint({ phase, spot }) {
      ctx.save()
      ctx.clearRect(0, 0, n, n)
      ctx.beginPath()
      ctx.arc(460, 460, 457, 0, Math.PI * 2)
      ctx.clip()
      ctx.drawImage(day, 0, 0)
      ctx.globalAlpha = phase / 100
      ctx.drawImage(night, 0, 0)
      ctx.globalAlpha = 1
      moon(ctx, phase / 100)
      if (previous !== phase) {
        previous = phase
        last = null
        brush.clearRect(0, 0, n, n)
      }
      if (spot) {
        const [x, y] = spot
        if (last) {
          const dx = x - last[0],
            dy = y - last[1],
            d = Math.hypot(dx, dy)
          for (let i = 26; i < d; i += 26)
            dab(last[0] + (dx * i) / d, last[1] + (dy * i) / d)
        }
        dab(x, y)
      }
      last = spot
      r.clearRect(0, 0, n, n)
      r.drawImage(phase > 50 ? day : night, 0, 0)
      if (phase <= 50) moon(r, 1)
      r.globalCompositeOperation = 'destination-in'
      r.drawImage(ink, 0, 0)
      r.globalCompositeOperation = 'source-over'
      ctx.drawImage(reveal, 0, 0)
      ctx.restore()
    },
    destroy() {},
  }
}
