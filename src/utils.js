import { TIPO_CAMBIO, ORDEN_JAPON } from './data/lista.js'

export const FX = TIPO_CAMBIO
const k = n => n.toLocaleString('en-US')
export const yen = n => '¥' + k(n)
export const mxn = n => '$' + k(Math.round(n * FX)) + ' MXN'
const mxn10 = n => k(Math.round((n * FX) / 10) * 10)

export const CATS = ['hoodies', 'playeras', 'pantalones', 'chamarras y suéteres', 'bolsas y accesorios', 'tenis y zapatos']
export const ESTADOS = ['pendiente', 'buscando', 'comprado']

const rk = it => { const r = CATS.indexOf(it.categoria); return r < 0 ? 99 : r }
const ojp = it => { const r = ORDEN_JAPON.indexOf(it.marca); return r < 0 ? 99 : r }

// Japón primero (en tu orden), luego por categoría (ropa primero, tenis al final)
export const ordenar = (a, b) =>
  (b.japon ? 1 : 0) - (a.japon ? 1 : 0) ||
  (a.japon ? ojp(a) - ojp(b) : 0) ||
  rk(a) - rk(b) ||
  a.i - b.i

export const pasa = (it, f, sin) =>
  (sin === 'cat' || f.cat === 'todas' || it.categoria === f.cat) &&
  (sin === 'est' || f.est === 'todos' || it.estado === f.est) &&
  (sin === 'mar' || f.mar === 'todas' || it.marca === f.mar)

// Rango de precio para la tarjeta: del más barato al más caro
export function rango(it) {
  const p = Array.isArray(it.precio) ? it.precio : []
  if (!p.length) return { yen: yen(it.presupuesto), mxn: mxn(it.presupuesto) }
  const a = Math.min(...p.map(x => x[1])), b = Math.max(...p.map(x => x[2]))
  return { yen: `¥${k(a)}–${k(b)}`, mxn: `≈ $${mxn10(a)}–${mxn10(b)} MXN` }
}

export const precioLinea = ([t, a, b]) => ({ yen: `${t}: ¥${k(a)}–${k(b)}`, mxn: `≈ $${mxn10(a)}–${mxn10(b)} MXN` })
