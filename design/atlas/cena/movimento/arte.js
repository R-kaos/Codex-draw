// Gravuras determinísticas, sem texturas ou imagens remotas.
function seed(n) {
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
}
function grain(c, random, amount) {
  const { width: w, height: h } = c.canvas
  const image = c.getImageData(0, 0, w, h),
    data = image.data
  for (let i = 0; i < data.length; i += 4) {
    const g = (random() - 0.5) * amount
    for (let v = 0; v < 3; v++) data[i + v] += g
  }
  c.putImageData(image, 0, 0)
}
export const works = [
  [
    'Serra Azul',
    'Entre as montanhas, a última luz do dia.',
    'Índigo, damasco e tinta da China',
    '#324076',
    '#f48054',
    '#ffcf81',
    '#ffe0a0',
    ['#a6636c', '#805275', '#524873', '#363962', '#18294c', '#0b1c34', '#061226'],
  ],
  [
    'Salinas',
    'A maré desenha um segundo céu.',
    'Jade, ocre e petróleo',
    '#0a4958',
    '#88b5a5',
    '#f0db9b',
    '#fff1b0',
    ['#8a9f80', '#598d80', '#366f68', '#215759', '#143d48', '#0b2b38', '#071c27'],
  ],
  [
    'Lua Fria',
    'A noite nasce antes da primeira estrela.',
    'Violeta, magnólia e azul profundo',
    '#16163d',
    '#715599',
    '#eca3a3',
    '#ffe0cf',
    ['#a97897', '#886287', '#634977', '#483367', '#30234e', '#1b183a', '#0a1123'],
  ],
]
export function landscape(canvas, idx, w = 1800, h = 1100) {
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d', { willReadFrequently: true }),
    rng = seed(784 + idx * 53)
  const [, , , top, mid, base, sun, layers] = works[idx]
  const sky = c.createLinearGradient(0, 0, 0, h * 0.58)
  sky.addColorStop(0, top)
  sky.addColorStop(0.68, mid)
  sky.addColorStop(1, base)
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  const sx = w * (w / h < 1 ? 0.64 : 0.71),
    sy = h * 0.31,
    r = Math.min(h * 0.16, w * 0.166)
  const halo = c.createRadialGradient(sx, sy, r * 0.8, sx, sy, r * 2.5)
  halo.addColorStop(0, sun + '60')
  halo.addColorStop(1, sun + '00')
  c.fillStyle = halo
  c.fillRect(0, 0, w, h)
  function ellipse(x, y, a, b, color) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
    c.fill()
  }
  ellipse(sx, sy, r, r, sun)
  for (let k = 0; k < 43; k++) {
    const x = rng() * w,
      y = rng() * 0.4 * h,
      len = rng() * w * 0.23
    for (let j = 0; j < 8; j++)
      ellipse(
        x + len * rng(),
        y + rng() * 0.012 * h,
        len * rng() * 0.8,
        0.0018 * h * rng(),
        sun + '26',
      )
  }
  for (let j = 0; j < 90; j++) ellipse(rng() * w, rng() * h * 0.24, 1.1, 1.1, '#fff9')
  const horizon = 0.58 * h
  function tree(x, y, height, color) {
    c.fillStyle = color
    c.fillRect(x - height * 0.014, y - height, height * 0.028, height)
    for (let j = 0; j < 18; j++) {
      const t = j / 22,
        span = height * (0.015 + t * 0.18) * (0.55 + rng() * 0.6)
      c.beginPath()
      c.moveTo(x, y - height * (1 - t))
      c.lineTo(x + span, y - height * (0.84 - t))
      c.lineTo(x, y - height * (0.9 - t))
      c.lineTo(x - span * 0.9, y - height * (0.85 - t))
      c.fill()
    }
  }
  function ridge(i, color) {
    const noise = Array.from({ length: 11 }, () => rng() * 6.28),
      line = []
    const grad = c.createLinearGradient(0, h * 0.32, 0, h * 0.64)
    grad.addColorStop(0, color)
    grad.addColorStop(1, i < 4 ? mid : color)
    c.fillStyle = grad
    c.beginPath()
    c.moveTo(0, h)
    for (let x = 0; x < w; x++) {
      const u = x / w
      let v = 0.45 + 0.049 * i + (0.72 - Math.abs(0.67 - u) * 2) * 0.1 - 0.07
      v += Math.sin(i * 3 + u * 7 + idx) * 0.041
      for (let j = 0; j < noise.length; j++)
        v += Math.sin(noise[j] + u * 13 * 2 ** j) * 0.031 * 0.59 ** j
      const y = Math.min(horizon + 1, v * h)
      line.push(y)
      c.lineTo(x, y)
    }
    c.lineTo(w, h)
    c.fill()
    if (i > 2)
      for (let x = 0; x < w; x += 1 + Math.floor(rng() * 4))
        if (line[x] < horizon - 4) tree(x, line[x] + 3, ((3 + rng() * 12) * i * h) / 3000, color)
  }
  layers.slice(0, 5).forEach((color, i) => ridge(i, color))
  // Reflexo interrompido pelas pequenas ondas.
  const mirror = document.createElement('canvas')
  mirror.width = w
  mirror.height = Math.ceil(horizon)
  mirror.getContext('2d', { willReadFrequently: true }).drawImage(canvas, 0, 0)
  for (let y = 0; y < h - horizon; y++) {
    const pos = Math.max(0, horizon - y),
      dx = (rng() - 0.5) * (2 + y * 0.052)
    c.drawImage(mirror, 0, pos, w, 1, dx, Math.floor(horizon) + y, w, 1)
  }
  const lake = c.createLinearGradient(0, horizon, 0, h)
  lake.addColorStop(0, mid + '50')
  lake.addColorStop(1, layers[5] + 'f0')
  c.fillStyle = lake
  c.fillRect(0, horizon, w, h)
  for (let i = 0; i < 3500; i++) {
    const d = rng(),
      x = rng() * w
    ellipse(
      x,
      horizon + h * d * 0.42,
      rng() * w * 0.022,
      0.2 + rng() * h * 0.0008,
      Math.abs(x - sx) < r * d * 1.6 && rng() > 0.36 ? sun + '95' : layers[5] + '22',
    )
  }
  for (let i = 0; i < 3; i++) {
    const left = i !== 1,
      extent = [0.58, 0.32, 0.92][i] * w
    for (let x = 0; x < extent; x++) {
      const px = left ? x : w - x - 1,
        t = x / extent
      const y =
        h *
        (0.48 +
          i * 0.17 +
          t * 0.25 +
          (i === 0 ? 0.37 : 0.17) * t ** 4 +
          Math.sin(t * 7) * 0.018 +
          Math.sin(t * 17) * 0.009)
      c.fillStyle = layers[i + 4]
      c.fillRect(px, y, 1, h - y)
      if (rng() < 0.32)
        tree(px, y + 2, h * (0.01 + rng() ** 3 * (1 - t) * (0.14 + i * 0.065)), layers[i + 4])
    }
  }
  for (let j = 0; j < 8; j++) {
    const x = sx - w * (0.075 + rng() * 0.24),
      y = sy - h * 0.13 + rng() * h * 0.092,
      a = ((4 + 9 * rng()) * w) / 1300
    c.beginPath()
    c.moveTo(x - a, y - a * 0.5)
    c.quadraticCurveTo(x - a * 0.36, y - a * 0.5, x, y)
    c.quadraticCurveTo(x + a * 0.38, y - a * 0.54, x + a, y - a * 0.4)
    c.quadraticCurveTo(x + a * 0.42, y - a * 0.36, x, y + a * 0.22)
    c.quadraticCurveTo(x - a * 0.43, y - a * 0.32, x - a, y - a * 0.5)
    c.fill()
  }
  grain(c, rng, 28)
}
export function planet(canvas, idx) {
  const n = (canvas.width = canvas.height = 840),
    c = canvas.getContext('2d'),
    image = c.createImageData(n, n),
    rand = seed(77)
  const table = Array.from({ length: 256 * 256 }, rand)
  const mix = (a, b, t) => a + t * (b - a)
  function noise(x, y) {
    const u = Math.floor(x),
      v = Math.floor(y),
      a = x - u,
      b = y - v
    const at = (x, y) => table[(x & 255) + ((y & 255) << 8)]
    return mix(mix(at(u, v), at(u + 1, v), a), mix(at(u, v + 1), at(u + 1, v + 1), a), b)
  }
  const colors = [
    [
      [68, 25, 21],
      [211, 97, 54],
      [255, 213, 150],
    ],
    [
      [8, 35, 69],
      [30, 134, 159],
      [187, 249, 220],
    ],
    [
      [46, 31, 67],
      [151, 114, 183],
      [241, 211, 204],
    ],
  ][idx]
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1,
        y = (j * 2) / n - 1,
        d = x * x + y * y
      if (d > 1) continue
      const z = Math.sqrt(1 - d),
        u = Math.atan2(x, z) * 4,
        v = Math.asin(y) * 6
      let t = 0
      for (let k = 1; k <= 128; k *= 2) t += (noise(u * k, v * k) - 0.5) / k ** 0.66
      const b = Math.sin((v + t * 0.67) * 9) + Math.sin((v + t * 0.39) * 21) * 0.43
      const factor = Math.max(0, Math.min(1, 0.46 + t * 0.87 + b * [0.06, 0.13, 0.22][idx]))
      const shade = Math.pow(Math.max(0, -0.64 * x - 0.58 * y + 0.42 * z), 0.72)
      const px = (j * n + i) * 4,
        g = rand() * 8
      for (let k = 0; k < 3; k++) {
        const luminance = mix(colors[0][k], colors[1][k], Math.min(1, factor * 2))
        image.data[px + k] =
          mix(luminance, colors[2][k], Math.max(0, 2 * factor - 1)) * (shade + 0.036) +
          g +
          Math.pow(1 - z, 3) * (30 + shade * 165)
      }
      image.data[px + 3] = 255
    }
  c.putImageData(image, 0, 0)
}
