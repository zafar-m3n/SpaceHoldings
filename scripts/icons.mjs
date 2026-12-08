// Builds a small offline icon subset (Phosphor) so the site never fetches icons at runtime.
// Run after adding an icon name below:  npm run icons
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const all = JSON.parse(readFileSync(require.resolve('@iconify-json/ph/icons.json'), 'utf8'))

const names = `
sparkle device-mobile globe-hemisphere-east buildings diamond t-shirt fish car-profile airplane-tilt
arrow-right arrow-up-right arrow-left arrow-down list x whatsapp-logo phone envelope-simple map-pin clock
linkedin-logo facebook-logo instagram-logo plus minus check handshake storefront package chart-line-up
file-pdf briefcase users-three compass shield-check lightbulb target eye download-simple paper-plane-tilt
caret-down calendar-blank leaf seal-check rocket-launch path chat-circle-dots crown hammer
`.trim().split(/\s+/)

const icons = {}
for (const n of names) {
  if (!all.icons[n]) throw new Error(`Unknown Phosphor icon: ${n}`)
  icons[n] = all.icons[n]
}
const subset = { prefix: 'ph', width: all.width ?? 256, height: all.height ?? 256, icons }
writeFileSync(new URL('../src/data/icons.json', import.meta.url), JSON.stringify(subset))
console.log(`Wrote ${names.length} icons to src/data/icons.json`)
