import { VISTAS } from '../App.jsx'

// Nombres cortos de las pestañas en celular
const CORTO = { 'guía de marcas': 'marcas' }

export default function Header({ vista, setVista, cuenta }) {
  return (
    <header className="sticky top-0 z-20 bg-bg/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:grid sm:grid-cols-3 sm:px-8 sm:py-5">
        <div className="whitespace-nowrap font-semibold tracking-[.3em]">日本 / LIST</div>
        <nav className="flex gap-4 sm:justify-center sm:gap-6">
          {VISTAS.map(v => (
            <button key={v} onClick={() => setVista(v)} className={`whitespace-nowrap ${v === vista ? 'text-fg' : 'text-mute hover:text-fg'}`}>
              <span className="sm:hidden">{CORTO[v] ?? v}</span>
              <span className="hidden sm:inline">{v}</span>
            </button>
          ))}
        </nav>
        <div className="hidden text-right text-mute sm:block">{cuenta}</div>
      </div>
    </header>
  )
}
