/**
 * Turns full-size photos in assets-original/images into web versions in public/images.
 * Run with: npm run images
 *
 * Each photo becomes name.webp (1280px wide) and name-640.webp (for phones).
 * og-share stays a JPG because link previews don't reliably support WebP.
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'assets-original/images'
const OUTPUT = 'public/images'
const WIDTHS = [
  { width: 1280, suffix: '' },
  { width: 640, suffix: '-640' },
]

const files = (await readdir(SOURCE, { recursive: true })).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
let before = 0
let after = 0

async function optimise(file) {
  const input = path.join(SOURCE, file)
  const { dir, name } = path.parse(file)
  await mkdir(path.join(OUTPUT, dir), { recursive: true })
  const { size } = await stat(input)
  before += size

  if (name === 'og-share') {
    const info = await sharp(input).rotate().resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUTPUT, dir, `${name}.jpg`))
    after += info.size
    return
  }
  for (const { width, suffix } of WIDTHS) {
    const out = path.join(OUTPUT, dir, `${name}${suffix}.webp`)
    const info = await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(out)
    after += info.size
  }
}

// A few at a time: quicker, without filling memory.
const queue = [...files]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) await optimise(file)
  }),
)

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
console.log(`${files.length} photos: ${mb(before)} → ${mb(after)}`)
