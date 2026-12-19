import { rango } from '../utils.js'

export default function Lista({ items, activos, abrirFiltros, abrir }) {
  const dos = items.some(x => x.japon) && items.some(x => !x.japon)
  const japon = items.filter(x => x.japon), resto = items.filter(x => !x.japon)

  const boton = (
    <button onClick={abrirFiltros} className={`whitespace-nowrap ${activos ? 'text-fg' : 'text-mute hover:text-fg'}`}>
      filtros{activos ? ` (${activos})` : ''} +
    </button>
  )

  return (
    <>
      {dos ? (
        <>
          <Seccion
            titulo={<>Japón <span className="sm:hidden">y exclusivos</span><span className="hidden sm:inline">· marcas japonesas y exclusivos</span></>}
            extra={boton} items={japon} abrir={abrir} />
          <Seccion titulo="Lo demás" items={resto} abrir={abrir} />
        </>
      ) : (
        <Seccion titulo={`${items.length} artículos`} extra={boton} items={items} abrir={abrir} />
      )}
      {!items.length && <p className="py-20 text-center text-mute">Nada con esos filtros</p>}
    </>
  )
}

function Seccion({ titulo, extra, items, abrir }) {
  return (
    <section className="mb-14">
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-2.5">
        <h2 className="text-mute">{titulo}</h2>
        {extra}
      </div>
      <Grid items={items} abrir={abrir} />
    </section>
  )
}

function Grid({ items, abrir }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
      {items.map(it => <Card key={it.i} it={it} onClick={() => abrir(it.i)} />)}
    </div>
  )
}

function Card({ it, onClick }) {
  const r = rango(it)
  return (
    <button onClick={onClick} className="group text-left normal-case">
      <div className="flex aspect-[4/5] items-center justify-center">
        {it.fotos[0] ? (
          <img src={it.fotos[0]} alt={it.nombre} loading="lazy"
            className="h-[82%] w-[82%] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : <span className="text-mute">— —</span>}
      </div>
      <div className="flex flex-col gap-1 pt-3 uppercase sm:flex-row sm:justify-between sm:gap-3">
        <div>
          {it.nombre}
          <div className="text-mute">{it.marca}</div>
        </div>
        <div className="whitespace-nowrap sm:text-right">
          {r.yen}
          <div className="text-mute">{r.mxn}</div>
        </div>
      </div>
    </button>
  )
}
