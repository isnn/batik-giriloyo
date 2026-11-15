// Builds the responsive copies that the site serves (src/assets/responsive/<id>-<width>.webp)
// from the master photos in src/assets/placeholders. Masters stay untouched.
// Run after adding or replacing a photo: node scripts/responsive-images.mjs
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const SRC = 'src/assets/placeholders'
const OUT = 'src/assets/responsive'
const WIDTHS = [480, 800, 1200, 1600]
const QUALITY = 75

sharp.concurrency(1)
sharp.cache(false)
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })

let total = 0
for (const file of readdirSync(SRC).filter((f) => f.endsWith('.webp')).sort()) {
  const id = file.slice(0, -'.webp'.length)
  const { width } = await sharp(join(SRC, file)).metadata()
  // Every width the master can fill, plus the master width itself when it is below the next step.
  const widths = WIDTHS.filter((w) => w <= width)
  if (widths.length === 0 || (width < 1600 && !widths.includes(width) && width - widths.at(-1) > 100)) widths.push(width)
  for (const w of widths) {
    const info = await sharp(join(SRC, file))
      .resize({ width: w })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(join(OUT, `${id}-${w}.webp`))
    total += info.size
  }
  console.log(id, widths.join(' '))
}
console.log(`total ${(total / 1024 / 1024).toFixed(1)} MB`)
