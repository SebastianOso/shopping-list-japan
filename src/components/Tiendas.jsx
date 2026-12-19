import { TIENDAS } from '../data/tiendas.js'

// Mismo orden que la lista: japonesas, luego thrift, luego las demás marcas
const oficial = TIENDAS.oficiales.map(t => ({ ...t, nombre: t.marca, detalle: t.tienda }))

export default function Tiendas() {
  return (
    <div className="max-w-[1100px]">
      <Seccion titulo="Marcas japonesas y exclusivos" filas={oficial.filter(t => t.japon)} />
      <Seccion titulo="Segunda mano / thrift" filas={TIENDAS.usado.map(t => ({ ...t, nombre: t.tienda, detalle: t.nota }))} />
      <Seccion titulo="Otras marcas en Japón" filas={oficial.filter(t => !t.japon)} />
    </div>
  )
}

function Seccion({ titulo, filas }) {
  return (
    <section className="mb-14">
      <h2 className="mb-1 border-b border-line pb-2.5 text-[13px] text-mute">{titulo}</h2>
      {filas.map(t => (
        <div key={t.nombre + t.zonas}
          className="grid grid-cols-[96px_1fr] items-center gap-x-4 gap-y-1 border-b border-line py-3 sm:grid-cols-[120px_1.2fr_2fr_1.5fr_auto] sm:gap-6">
          <div className="row-span-4 flex aspect-[4/3] items-center justify-center overflow-hidden text-[9px] text-mute sm:row-span-1">
            {t.foto ? <img src={t.foto} alt="" loading="lazy" className="h-full w-full object-cover" /> : 'sin foto'}
          </div>
          <div>{t.nombre}</div>
          <div className="text-[11px] normal-case tracking-[.02em]">{t.zonas}</div>
          <div className="text-[11px] normal-case tracking-[.02em] text-mute">{t.detalle}</div>
          <a href={t.mapa} target="_blank" rel="noreferrer" className="underline underline-offset-2">mapa →</a>
        </div>
      ))}
    </section>
  )
}
