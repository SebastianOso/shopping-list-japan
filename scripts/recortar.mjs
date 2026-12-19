// Quita el espacio vacío alrededor de las fotos de artículos y deja 5% de margen
import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'node:fs'
const fotos = process.argv.slice(2)
for (const f of fotos) {
  const p = `public/img/${f}`
  const buf = readFileSync(p) // se lee entero para no dejar el archivo abierto en Windows
  const { data, info } = await sharp(buf).trim({ threshold: 30 }).toBuffer({ resolveWithObject: true })
  const pad = Math.round(Math.max(info.width, info.height) * 0.05)
  // Color exacto de la esquina, para que el margen nuevo sea idéntico al fondo
  const esquina = await sharp(buf).extract({ left: 0, top: 0, width: 1, height: 1 }).removeAlpha().raw().toBuffer()
  const fondo = { r: esquina[0], g: esquina[1], b: esquina[2] }
  const out = await sharp(data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: fondo }).jpeg({ quality: 90 }).toBuffer()
  writeFileSync(p, out)
  console.log(f, info.width + 2 * pad, 'x', info.height + 2 * pad)
}
