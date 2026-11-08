// Crops placeholder images from the approved full-page screenshot using the
// regions listed in Asset_Manifest.csv. Output keeps native screenshot pixels:
// no upscaling, so these stay low-resolution placeholders until real photos arrive.
import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const SOURCE = 'docs/design/design_references/pages/01_beranda_approved_full_page_v2_hijab.png'
const MANIFEST = 'docs/design/documentation/Asset_Manifest.csv'
const OUT_DIR = 'src/assets/placeholders'
const WANTED = new Set([
  ...Array.from({ length: 17 }, (_, i) => `BG-${String(i + 1).padStart(3, '0')}`),
  'BG-021',
])

// UI baked into the screenshot (motif badge on product photos, step number on
// workshop photos) is covered with a feathered patch of nearby texture from the
// same crop. Boxes are [x, y, w, h] in crop pixels; the patch comes from `dx`/`dy` px away.
const PATCH = {
  'BG-004': { box: [118, 56, 45, 43], dx: -48 },
  'BG-005': { box: [111, 56, 45, 43], dx: -48 },
  'BG-006': { box: [107, 56, 45, 42], dx: -48 },
  'BG-007': { box: [102, 56, 45, 43], dx: -48 },
  'BG-009': { box: [0, 0, 34, 28], dy: 30 },
  'BG-010': { box: [0, 0, 34, 28], dy: 30 },
  'BG-011': { box: [0, 0, 34, 28], dy: 30 },
  'BG-012': { box: [0, 0, 34, 28], dy: 30 },
}

// Manifest regions that include some of the surrounding card; trimmed as [top, right, bottom, left] px.
const INSET = {
  'BG-002': [14, 0, 0, 0],
  'BG-003': [15, 0, 0, 15],
  'BG-008': [5, 0, 0, 0],
}

const csv = await readFile(MANIFEST, 'utf8')
await mkdir(OUT_DIR, { recursive: true })

let count = 0
for (const line of csv.split('\n')) {
  const id = line.match(/^﻿?(BG-\d{3}),/)?.[1]
  if (!id || !WANTED.has(id)) continue
  const region = line.match(/region \((\d+), (\d+), (\d+), (\d+)\)/)
  if (!region) throw new Error(`${id}: no region in manifest`)
  const [left, top, right, bottom] = region.slice(1).map(Number)
  const [it, ir, ib, il] = INSET[id] ?? [0, 0, 0, 0]
  const box = { left: left + il, top: top + it, right: right - ir, bottom: bottom - ib }
  const out = `${OUT_DIR}/${id.toLowerCase()}.webp`
  let img = sharp(SOURCE).extract({ left: box.left, top: box.top, width: box.right - box.left, height: box.bottom - box.top })
  const patch = PATCH[id]
  if (patch) {
    const [x, y, w, h] = patch.box
    const crop = await img.png().toBuffer()
    // Feathered alpha so the patch blends into the fabric instead of leaving a hard seam.
    const feather = 6
    const mask = Buffer.alloc(w * h)
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        // Soft edges only on sides that face the rest of the image, not the crop border.
        const edge = Math.min(x === 0 ? feather : i, y === 0 ? feather : j, w - 1 - i, h - 1 - j)
        mask[j * w + i] = Math.round(255 * Math.min(1, edge / feather))
      }
    const texture = await sharp(crop)
      .extract({ left: x + (patch.dx ?? 0), top: y + (patch.dy ?? 0), width: w, height: h })
      .removeAlpha()
      .joinChannel(mask, { raw: { width: w, height: h, channels: 1 } })
      .png()
      .toBuffer()
    img = sharp(crop).composite([{ input: texture, left: x, top: y }])
  }
  await img.webp({ quality: 90 }).toFile(out)
  console.log(`${id} -> ${out} (${box.right - box.left}x${box.bottom - box.top})`)
  count++
}

if (count !== WANTED.size) throw new Error(`expected ${WANTED.size} crops, made ${count}`)
