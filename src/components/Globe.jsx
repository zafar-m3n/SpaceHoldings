import { useEffect, useRef } from 'react'
import landDots from '@/data/land-dots.json'

// Colombo, and broad trading regions. Illustrative directions of trade only:
// no claim is made about specific markets or offices.
const HOME = { name: 'Sri Lanka', lng: 79.86, lat: 6.93 }
export const regions = [
  { name: 'Middle East', lng: 55.3, lat: 25.2 },
  { name: 'Europe', lng: 9.0, lat: 48.5 },
  { name: 'East Asia', lng: 121.5, lat: 31.2 },
  { name: 'Southeast Asia', lng: 103.8, lat: 1.35 },
  { name: 'South Asia', lng: 77.2, lat: 28.6 },
  { name: 'Africa', lng: 36.8, lat: -1.3 },
  { name: 'Oceania', lng: 151.2, lat: -33.9 },
  { name: 'North America', lng: -74.0, lat: 40.7 },
]

const IN = '95, 179, 176' // tide: inbound
const OUT = '248, 250, 251' // arctic: outbound
const RAD = Math.PI / 180

function toVec(lng, lat) {
  const l = lng * RAD
  const p = lat * RAD
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]
}

// Spherical interpolation between two unit vectors
function slerp(a, b, t) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const w = Math.acos(dot)
  if (w < 1e-6) return a
  const s = Math.sin(w)
  const k1 = Math.sin((1 - t) * w) / s
  const k2 = Math.sin(t * w) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

const dots = []
for (let i = 0; i < landDots.length; i += 2) dots.push(toVec(landDots[i], landDots[i + 1]))
const home = toVec(HOME.lng, HOME.lat)

// Each arc: 48 points along the great circle, lifted in the middle.
const arcs = regions.map((r, i) => {
  const dest = toVec(r.lng, r.lat)
  const dot = home[0] * dest[0] + home[1] * dest[1] + home[2] * dest[2]
  const lift = 0.05 + Math.min(Math.acos(dot), 1.4) * 0.1
  const pts = []
  for (let k = 0; k <= 48; k++) {
    const t = k / 48
    const v = slerp(home, dest, t)
    const h = 1 + lift * Math.sin(Math.PI * t)
    pts.push([v[0] * h, v[1] * h, v[2] * h])
  }
  return { ...r, dest, pts, offset: (i * 0.137) % 1, speed: 0.9 + (i % 3) * 0.18 }
})

export default function Globe({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let yaw = -HOME.lng * RAD + 0.35 // start with Sri Lanka just right of centre
    let pitch = 0.32
    let vel = reduce ? 0 : 0.0009
    let dragging = false
    let last = null
    let raf = 0
    let visible = true
    let w = 0
    let h = 0
    let dpr = 1

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }

    const rotate = (v) => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw)
      const x1 = v[0] * cy + v[2] * sy
      const z1 = -v[0] * sy + v[2] * cy
      const cp = Math.cos(pitch), sp = Math.sin(pitch)
      const y2 = v[1] * cp - z1 * sp
      const z2 = v[1] * sp + z1 * cp
      return [x1, y2, z2]
    }

    const draw = (time) => {
      const R = Math.min(w, h) * 0.46
      const cx = w / 2
      const cy = h / 2
      const P = (r) => [cx + r[0] * R, cy - r[1] * R]
      const onTop = (r) => r[2] > 0 || r[0] * r[0] + r[1] * r[1] > 1
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      // Sphere body + atmosphere
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18)
      glow.addColorStop(0, 'rgba(0,124,122,0.22)')
      glow.addColorStop(1, 'rgba(0,124,122,0)')
      ctx.fillStyle = glow
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill()
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      body.addColorStop(0, '#13585d')
      body.addColorStop(1, '#071a1c')
      ctx.fillStyle = body
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(185,214,213,0.18)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Land dots, brighter toward the viewer
      for (const d of dots) {
        const r = rotate(d)
        if (r[2] <= 0) continue
        const [x, y] = P(r)
        ctx.fillStyle = `rgba(205,213,219,${0.18 + r[2] * 0.62})`
        ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8)
      }

      // Arcs: a faint full path, then one pulse out and one pulse in
      const t = time / 1000
      for (const a of arcs) {
        const pts = a.pts.map(rotate)
        ctx.lineWidth = 1
        ctx.strokeStyle = 'rgba(205,213,219,0.22)'
        ctx.beginPath()
        let pen = false
        for (const r of pts) {
          if (!onTop(r)) { pen = false; continue }
          const [x, y] = P(r)
          if (pen) ctx.lineTo(x, y); else { ctx.moveTo(x, y); pen = true }
        }
        ctx.stroke()

        const pulses = [
          { phase: reduce ? 0.6 : (t * 0.16 * a.speed + a.offset) % 1, color: OUT, dir: 1 },
          { phase: reduce ? 0.6 : (t * 0.16 * a.speed + a.offset + 0.5) % 1, color: IN, dir: -1 },
        ]
        for (const p of pulses) {
          const head = p.phase
          const tail = Math.max(0, head - 0.22)
          const N = pts.length - 1
          ctx.lineWidth = 2
          ctx.lineCap = 'round'
          for (let k = Math.floor(tail * N); k < Math.floor(head * N); k++) {
            const i0 = p.dir === 1 ? k : N - k
            const i1 = p.dir === 1 ? k + 1 : N - k - 1
            const r0 = pts[i0], r1 = pts[i1]
            if (!onTop(r0) || !onTop(r1)) continue
            const alpha = (k - tail * N) / ((head - tail) * N || 1)
            ctx.strokeStyle = `rgba(${p.color},${(alpha * 0.95).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(...P(r0))
            ctx.lineTo(...P(r1))
            ctx.stroke()
          }
        }

        // Region dot + label
        const end = rotate(a.dest)
        if (end[2] > 0.15) {
          const [x, y] = P(end)
          ctx.fillStyle = 'rgba(248,250,251,0.9)'
          ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill()
          ctx.font = '500 11px Archivo, sans-serif'
          ctx.fillStyle = `rgba(205,213,219,${Math.min(1, end[2] * 1.4)})`
          ctx.fillText(a.name.toUpperCase(), x + 7, y + 4)
        }
      }

      // Sri Lanka marker with a slow ring
      const hr = rotate(home)
      if (hr[2] > 0) {
        const [x, y] = P(hr)
        const ring = reduce ? 0.5 : (t * 0.6) % 1
        ctx.strokeStyle = `rgba(95,179,176,${1 - ring})`
        ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(x, y, 4 + ring * 14, 0, Math.PI * 2); ctx.stroke()
        ctx.fillStyle = '#5fb3b0'
        ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill()
        ctx.font = '600 12px Archivo, sans-serif'
        ctx.fillStyle = '#f8fafb'
        ctx.fillText('SRI LANKA', x + 10, y - 8)
      }
    }

    const loop = (time) => {
      if (!dragging) {
        yaw += vel
        if (!reduce) vel += (0.0009 - vel) * 0.02 // settle back to the idle spin after a fling
      }
      draw(time)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    }

    const onDown = (e) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - last.x
      const dy = e.clientY - last.y
      last = { x: e.clientX, y: e.clientY }
      yaw += dx * 0.005
      pitch = Math.max(-0.9, Math.min(0.9, pitch + dy * 0.004))
      vel = dx * 0.0006
      if (reduce) draw(performance.now())
    }
    const onUp = () => { dragging = false }

    resize()
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()) })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    document.fonts?.ready.then(() => draw(performance.now()))
    if (reduce) draw(0)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`A globe with lines of trade running between Sri Lanka and ${regions.map((r) => r.name).join(', ')}.`}
      className={`touch-pan-y cursor-grab select-none active:cursor-grabbing ${className}`}
    />
  )
}
