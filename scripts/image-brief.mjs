// Writes IMAGE-BRIEF.md from src/data/images.js:  npm run brief
import { writeFileSync, readdirSync } from 'node:fs'

const { imageBrief } = await import('../src/data/images.js')

const have = new Set(
  readdirSync(new URL('../src/assets/images/', import.meta.url))
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
    .map((f) => f.replace(/\.\w+$/, '')),
)

const rows = Object.entries(imageBrief)
let md = `# Space Holdings — photo brief

Save each photo as \`src/assets/images/<file name>.jpg\` (PNG and WebP also work). It replaces the placeholder automatically.
Photos are shown cropped to the ratio given, so keep the subject near the centre.

Overall style: **bold, modern, clean**. Rich contrast, real places and products, no cheesy poses.
Colour should sit well next to the brand's black (#111111) and teal (#007C7A); cool or neutral grading works best.

Status: ${rows.filter(([id]) => have.has(id)).length} of ${rows.length} supplied.

| File name | Where | Type | Ratio / min size | Subject | Search keywords | Notes |
|---|---|---|---|---|---|---|
`
for (const [id, b] of rows) {
  md += `| \`${id}\`${have.has(id) ? ' ✅' : ''} | ${b.page} | ${b.type} | ${b.ratio} · ${b.min} | ${b.subject} | ${b.keywords.join('; ')} | ${b.notes ?? ''} |\n`
}
writeFileSync(new URL('../IMAGE-BRIEF.md', import.meta.url), md)
console.log(`IMAGE-BRIEF.md written (${rows.length} images)`)
