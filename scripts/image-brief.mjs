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

Save each photo as \`src/assets/images/<file name>.webp\` (JPG and PNG also work). It replaces the placeholder automatically.
Photos are shown cropped to the ratio given, so keep the subject near the centre.

**Source rules:** real photographs only (no AI-generated images) and Premium-licensed assets only (Magnific / Freepik Premium). No free assets.

**Size:** landscape, at least 2400 px wide, subject centred. Save as WebP at about 2400 px wide, ideally under ~300 KB.

**Business banners (\`div-*\`):** each fills a full-width banner on its business page, with white headline text over a dark gradient at the bottom left. \`div-gems\`, \`div-fisheries\` and \`div-beauty\` are also cropped to a tall 4:5 frame on the home page, so their subject must survive a centre crop.

**Mood:** dark, moody, premium. The site uses Jet Black and Deep Teal (#0D4F54), with Teal (#007C7A) as the accent. Avoid bright, busy or cheesy stock; no visible logos or text.

Status: ${rows.filter(([id]) => have.has(id)).length} of ${rows.length} supplied.

| File name | Where | Type | Ratio / min size | Subject | Search keywords | Notes |
|---|---|---|---|---|---|---|
`
for (const [id, b] of rows) {
  md += `| \`${id}\`${have.has(id) ? ' ✅' : ''} | ${b.page} | ${b.type} | ${b.ratio} · ${b.min} | ${b.subject} | ${b.keywords.join('; ')} | ${b.notes ?? ''} |\n`
}
const { imageSources = {} } = await import('../src/data/images.js')
const sourced = Object.entries(imageSources)
if (sourced.length) {
  md += `
## Sources

All downloaded from Magnific (Freepik) under the Premium licence; resized to 2400 px wide and saved as WebP.

| File name | Magnific asset | Licence | Real photo |
|---|---|---|---|
`
  for (const [id, s] of sourced) md += `| \`${id}\` | [${s.title} (ID ${s.assetId})](${s.url}) | ${s.licence} | ${s.realPhoto ? 'Yes, not AI-generated' : 'No'} |
`
}
writeFileSync(new URL('../IMAGE-BRIEF.md', import.meta.url), md)
console.log(`IMAGE-BRIEF.md written (${rows.length} images)`)
