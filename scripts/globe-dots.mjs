// Precomputes the dotted land points for the hero globe, so the browser
// ships only a small array (no world map, no topojson) at runtime.
// Run:  npm run globe
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { feature } from 'topojson-client'
import { geoContains } from 'd3-geo'

const require = createRequire(import.meta.url)
const topo = JSON.parse(readFileSync(require.resolve('world-atlas/land-110m.json'), 'utf8'))
const land = feature(topo, topo.objects.land)

const step = 1.7 // degrees between dots
const dots = []
for (let lat = -58; lat <= 78; lat += step) {
  const lngStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.2)
  for (let lng = -180; lng < 180; lng += lngStep) {
    if (geoContains(land, [lng, lat])) dots.push(+lng.toFixed(1), +lat.toFixed(1))
  }
}
writeFileSync(new URL('../src/data/land-dots.json', import.meta.url), JSON.stringify(dots))
console.log(`Wrote ${dots.length / 2} land dots`)
