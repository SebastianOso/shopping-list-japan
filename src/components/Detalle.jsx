import { yen, mxn, precioLinea } from '../utils.js'

export default function Detalle({ it }) {
  return (
    <div key={it.nombre}>
      <div className="clear-both -mx-5 mt-3 mb-4 grid sm:-mx-8" style={{ gridTemplateColumns: `repeat(${Math.max(1, it.fotos.length)}, 1fr)` }}>
        {it.fotos.map(s => (
          <div key={s} className={`flex items-center justify-center ${it.fotos.length > 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
            <img src={s} alt="" className="h-[86%] w-[86%] object-contain mix-blend-multiply" />
          </div>
        ))}
      </div>
      <h2 className="text-mute">{it.marca}</h2>
      <h1 className="mt-1 mb-4 text-[13px] font-medium">{it.nombre}</h1>

      <Fila k="Colores">{it.colores.join(' · ')}</Fila>
      <Fila k="Talla">{it.talla || '—'}</Fila>
      <Fila k="Precio">
        {(Array.isArray(it.precio) ? it.precio : []).map(p => {
          const l = precioLinea(p)
          return <div key={l.yen}>{l.yen}<div className="text-mute">{l.mxn}</div></div>
        })}
      </Fila>
      <Fila k="Presupuesto">{yen(it.presupuesto)} · {mxn(it.presupuesto)}</Fila>
      <Fila k="Tienda oficial" html={it.oficial} />
      <Fila k="Segunda mano" html={it.usado} />

      {!!it.videos?.length && (
        <div className="mt-5 flex flex-wrap gap-2">
          <h3 className="mb-1 w-full text-mute">Conoce la marca</h3>
          {it.videos.map(v => (
            <div key={v.id} className={`bg-black ${v.short ? 'aspect-[9/16] w-[calc(50%-4px)]' : 'aspect-video w-full'}`}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                title="video" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
                allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen
                className="block h-full w-full border-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Una fila del detalle: etiqueta a la izquierda, valor a la derecha
function Fila({ k, children, html }) {
  if (!children && !html) return null
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3 border-t border-line py-2.5 text-[12px] normal-case tracking-[.02em]">
      <span className="text-[10px] uppercase tracking-[.06em] text-mute">{k}</span>
      {html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : <span>{children}</span>}
    </div>
  )
}
