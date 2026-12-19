import { MARCAS } from '../data/marcas.js'

export default function Guia() {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {MARCAS.map(m => (
        <div key={m.marca}>
          <div className="grid grid-cols-2 gap-1.5">
            <Foto src={m.logo} cap={m.cap[0]} logo={m.cap[0] === 'logo'} />
            {m.tag ? <Foto src={m.tag} cap={m.cap[1]} />
              : <div className="flex aspect-square items-center justify-center border border-line p-4 text-center text-mute">sin foto de etiqueta</div>}
          </div>
          <div className="pt-3.5">
            {m.marca}
            <div className="mt-0.5 text-[12px] normal-case tracking-[.04em] text-mute">{m.kana}</div>
          </div>
          {!!m.senas.length && (
            <ul className="mt-2.5 border-t border-line pt-2.5 text-[11px] normal-case tracking-[.02em] text-fg/80">
              {m.senas.map(s => <li key={s}>{s}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

function Foto({ src, cap, logo }) {
  return (
    <div className="relative aspect-square overflow-hidden border border-line">
      <img src={src} alt={cap} loading="lazy"
        className={`block h-full w-full mix-blend-multiply ${logo ? 'object-contain p-3.5' : 'object-cover'}`} />
      <span className="absolute bottom-1.5 left-1.5 bg-bg/90 px-1.5 py-0.5 text-[10px]">{cap}</span>
    </div>
  )
}
