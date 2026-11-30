import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const raw = path.join(root, 'assets-raw')
const out = path.join(root, 'public', 'images')

async function ensure() {
  await mkdir(path.join(out, 'hero'), { recursive: true })
  await mkdir(path.join(out, 'products'), { recursive: true })
  await mkdir(path.join(out, 'about'), { recursive: true })
}

async function raster(source, destBase, width) {
  const input = path.join(raw, source)
  const image = sharp(input).rotate().resize({ width, withoutEnlargement: true })
  await image.webp({ quality: 78 }).toFile(`${destBase}.webp`)
  await sharp(input).rotate().resize({ width, withoutEnlargement: true }).jpeg({ quality: 76, mozjpeg: true }).toFile(`${destBase}.jpg`)
}

async function cutoutTruck() {
  const { data, info } = await sharp(path.join(raw, 'truck-green.jpg')).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const maxRb = Math.max(r, b)
    if (g > 70 && g > r + 25 && g > b + 25) {
      data[i] = 0
      data[i + 1] = 0
      data[i + 2] = 0
      data[i + 3] = 0
    } else if (g > maxRb + 8) {
      const spill = Math.min(1, (g - maxRb) / 70)
      data[i + 3] = Math.round(data[i + 3] * (1 - spill))
      data[i + 1] = Math.min(g, maxRb + 4)
      if (data[i + 3] < 16) {
        data[i] = 0
        data[i + 1] = 0
        data[i + 2] = 0
        data[i + 3] = 0
      }
    }
  }
  const trimmed = await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .resize({ width: 1600, withoutEnlargement: true })
    .png()
    .toBuffer()
  await sharp(trimmed).png().toFile(path.join(out, 'hero', 'truck.png'))
  await sharp(trimmed).webp({ quality: 86, alphaQuality: 96 }).toFile(path.join(out, 'hero', 'truck.webp'))
}

await ensure()
await Promise.all([
  raster('landscape-fields.jpg', path.join(out, 'hero', 'fields'), 2000),
  raster('road-side.jpg', path.join(out, 'hero', 'road'), 2000),
  raster('spices-still.jpg', path.join(out, 'hero', 'spices'), 1800),
  raster('laboratory.jpg', path.join(out, 'hero', 'laboratory'), 1800),
  raster('crop-rows.jpg', path.join(out, 'about', 'crops'), 1600),
  raster('moringa-leaves.jpg', path.join(out, 'about', 'moringa'), 1600),
  raster('landscape-fields.jpg', path.join(out, 'about', 'fields'), 1800),
  raster('turmeric-powder.jpg', path.join(out, 'products', 'turmeric-powder'), 1400),
  raster('red-chilli-powder.jpg', path.join(out, 'products', 'red-chilli-powder'), 1400),
  raster('moringa-leaf-powder.jpg', path.join(out, 'products', 'moringa-leaf-powder'), 1400),
  raster('beetroot-powder.jpg', path.join(out, 'products', 'beetroot-powder'), 1400),
  raster('cumin-seeds.jpg', path.join(out, 'products', 'cumin-seeds'), 1400),
  raster('coriander-powder.jpg', path.join(out, 'products', 'coriander-powder'), 1400),
  raster('black-pepper.jpg', path.join(out, 'products', 'black-pepper'), 1400),
  raster('ginger-powder.jpg', path.join(out, 'products', 'ginger-powder'), 1400),
  raster('amla-powder.jpg', path.join(out, 'products', 'amla-powder'), 1400),
  raster('vegetable-powders.jpg', path.join(out, 'products', 'vegetable-powders'), 1400),
  raster('crop-rows.jpg', path.join(out, 'products', 'custom-sourcing'), 1400),
])
await cutoutTruck()
console.log('Images written to public/images')
