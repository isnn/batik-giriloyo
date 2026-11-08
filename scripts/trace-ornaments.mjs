// Traces the botanical ornaments in the approved screenshot into SVG paths.
// Steps: crop + upscale, key out the section background, threshold to a mask,
// follow the mask's pixel boundaries into closed loops, simplify (Ramer-Douglas-
// Peucker) and smooth corners with quadratic curves. Output is a single-colour
// SVG per ornament. These are tracings, not the original vector masters.
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const SOURCE = 'docs/design/design_references/pages/01_beranda_approved_full_page_v2_hijab.png'
const OUT_DIR = 'src/assets/ornaments'
const SCALE = 4
const EPSILON = 0.8 // simplification tolerance, in upscaled px
const MIN_AREA = 90 // drop specks (and pinholes) smaller than this, in upscaled px²
const BRIDGE = 0.35 // gap-closing blur, in reference px
const BRIDGE_CUT = 100 // 0-255; below 128 joins near-touching strokes

// [left, top, right, bottom] in reference pixels; `dark` = ornament sits on dark green.
// `contrast` = how far (0-255 luminance) a stroke must stand out from its surroundings.
const ORNAMENTS = {
  'hero-left': { region: [0, 78, 52, 383], contrast: 9 },
  'collection-right': { region: [752, 528, 798, 700], contrast: 9 },
  'collection-bottom-left': { region: [0, 852, 92, 917], contrast: 9 },
  'tour-left': { region: [0, 922, 46, 1284], dark: true, contrast: 4 },
  'order-right': { region: [718, 1287, 798, 1392], contrast: 9 },
  'stories-left': { region: [0, 1522, 38, 1700], contrast: 9 },
  'visit-right': { region: [754, 1736, 798, 1903], dark: true, contrast: 6 },
}

const LIGHT = { fill: '#c4803a', from: 18, dark: false }
const DARK = { fill: '#c99648', from: 16, dark: true }

/**
 * Stroke mask. A pixel belongs to the ornament when it differs from the section
 * background AND stands out from its own neighbourhood (darker on ivory, lighter
 * on green). The local test keeps the thin line work and drops tinted fills.
 */
async function strokeMask([left, top, right, bottom], style, contrast) {
  const { data, info } = await sharp(SOURCE)
    .extract({ left, top, width: right - left, height: bottom - top })
    .resize({ width: (right - left) * SCALE, kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const counts = new Map()
  for (let i = 0; i < data.length; i += 3) {
    const key = `${data[i] >> 3},${data[i + 1] >> 3},${data[i + 2] >> 3}`
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const bg = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map((v) => Number(v) * 8 + 4)

  const lum = Buffer.alloc(width * height)
  for (let i = 0, j = 0; i < data.length; i += 3, j++)
    lum[j] = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
  // Light blur removes screenshot grain (it otherwise traces as hatching).
  const raw = { raw: { width, height, channels: 1 } }
  // extractChannel keeps the output single-channel (sharp widens it to RGB otherwise).
  const blur = (sigma) => sharp(lum, raw).blur(sigma).extractChannel(0).raw().toBuffer()
  const smooth = await blur(0.45 * SCALE)
  const local = await blur(2.5 * SCALE)

  const mask = new Uint8Array(width * height)
  for (let i = 0, j = 0; i < data.length; i += 3, j++) {
    const d = Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2])
    const stand = style.dark ? smooth[j] - local[j] : local[j] - smooth[j]
    mask[j] = d >= style.from && stand >= contrast ? 1 : 0
  }
  return { mask: await bridge(mask, width, height), width, height }
}

/**
 * Close hairline gaps so each stroke traces as one continuous line: blur the
 * binary mask and re-threshold below the midpoint, which joins strokes that
 * almost touch and rounds off the jagged screenshot edges.
 */
async function bridge(mask, width, height) {
  const grey = Buffer.alloc(width * height)
  for (let i = 0; i < mask.length; i++) grey[i] = mask[i] * 255
  const soft = await sharp(grey, { raw: { width, height, channels: 1 } })
    .blur(BRIDGE * SCALE)
    .extractChannel(0)
    .raw()
    .toBuffer()
  const out = new Uint8Array(width * height)
  for (let i = 0; i < out.length; i++) out[i] = soft[i] >= BRIDGE_CUT ? 1 : 0
  return out
}

/** Closed boundary loops of the mask, inside kept on the right (clockwise in screen space). */
function traceLoops({ mask, width, height }) {
  const inside = (x, y) => x >= 0 && y >= 0 && x < width && y < height && mask[y * width + x] === 1
  const next = new Map() // "x,y" -> list of end points
  const add = (x1, y1, x2, y2) => {
    const k = `${x1},${y1}`
    if (!next.has(k)) next.set(k, [])
    next.get(k).push([x2, y2])
  }
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (!inside(x, y)) continue
      if (!inside(x, y - 1)) add(x, y, x + 1, y)
      if (!inside(x + 1, y)) add(x + 1, y, x + 1, y + 1)
      if (!inside(x, y + 1)) add(x + 1, y + 1, x, y + 1)
      if (!inside(x - 1, y)) add(x, y + 1, x, y)
    }

  const loops = []
  for (const [startKey, ends] of next) {
    while (ends.length) {
      const [sx, sy] = startKey.split(',').map(Number)
      const loop = [[sx, sy]]
      let [px, py] = [sx, sy]
      let [cx, cy] = ends.pop()
      while (!(cx === sx && cy === sy)) {
        loop.push([cx, cy])
        const options = next.get(`${cx},${cy}`)
        // At a saddle vertex prefer the right turn so touching shapes stay separate.
        let pick = 0
        if (options.length > 1) {
          const [dx, dy] = [cx - px, cy - py]
          pick = options.findIndex(([nx, ny]) => (nx - cx) * dy - (ny - cy) * dx < 0)
          if (pick < 0) pick = 0
        }
        const [nx, ny] = options.splice(pick, 1)[0]
        ;[px, py, cx, cy] = [cx, cy, nx, ny]
      }
      loops.push(loop)
    }
  }
  return loops
}

function area(points) {
  let a = 0
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i]
    const [x2, y2] = points[(i + 1) % points.length]
    a += x1 * y2 - x2 * y1
  }
  return a / 2
}

function rdp(points, epsilon) {
  if (points.length < 3) return points
  const [ax, ay] = points[0]
  const [bx, by] = points[points.length - 1]
  const len = Math.hypot(bx - ax, by - ay) || 1
  let max = 0
  let index = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const d = Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / len
    if (d > max) [max, index] = [d, i]
  }
  if (max <= epsilon) return [points[0], points[points.length - 1]]
  return [...rdp(points.slice(0, index + 1), epsilon).slice(0, -1), ...rdp(points.slice(index), epsilon)]
}

function simplifyClosed(loop, epsilon) {
  // Split at the point farthest from the start so RDP keeps both halves' shape.
  let far = 0
  let best = -1
  for (let i = 0; i < loop.length; i++) {
    const d = Math.hypot(loop[i][0] - loop[0][0], loop[i][1] - loop[0][1])
    if (d > best) [best, far] = [d, i]
  }
  const a = rdp(loop.slice(0, far + 1), epsilon)
  const b = rdp([...loop.slice(far), loop[0]], epsilon)
  return [...a.slice(0, -1), ...b.slice(0, -1)]
}

const fmt = (n) => Number(n.toFixed(1))

/** Smooth closed polygon: curve through edge midpoints with vertices as control points. */
function smoothPath(points) {
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const n = points.length
  const start = mid(points[n - 1], points[0])
  let d = `M${fmt(start[0])} ${fmt(start[1])}`
  for (let i = 0; i < n; i++) {
    const m = mid(points[i], points[(i + 1) % n])
    d += `Q${fmt(points[i][0])} ${fmt(points[i][1])} ${fmt(m[0])} ${fmt(m[1])}`
  }
  return `${d}Z`
}

await mkdir(OUT_DIR, { recursive: true })

for (const [name, { region, dark, contrast }] of Object.entries(ORNAMENTS)) {
  const style = dark ? DARK : LIGHT
  const bitmap = await strokeMask(region, style, contrast)
  const loops = traceLoops(bitmap)
    .filter((loop) => Math.abs(area(loop)) >= MIN_AREA)
    .map((loop) => simplifyClosed(loop, EPSILON))
    .filter((loop) => loop.length >= 3)
  const d = loops.map(smoothPath).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bitmap.width} ${bitmap.height}"><path fill="${style.fill}" fill-rule="evenodd" d="${d}"/></svg>\n`
  const file = `${OUT_DIR}/${name}.svg`
  await writeFile(file, svg)
  console.log(`${name} -> ${file} (${loops.length} shapes, ${(svg.length / 1024).toFixed(1)} KB)`)
}
