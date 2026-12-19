import { useEffect } from 'react'

// Panel lateral (detalle y filtros). En celular ocupa toda la pantalla.
export default function Panel({ abierto, cerrar, children }) {
  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
  }, [abierto])

  return (
    <div className={abierto ? '' : 'pointer-events-none'}>
      <div onClick={cerrar}
        className={`fixed inset-0 z-30 bg-bg/60 transition-opacity duration-300 ${abierto ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        className={`fixed top-0 right-0 z-40 h-full w-full overflow-y-auto border-l border-line bg-bg px-5 pt-5 pb-12 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:w-[460px] sm:px-8 sm:pt-7 ${abierto ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={cerrar} className="float-right">Cerrar ✕</button>
        {children}
      </aside>
    </div>
  )
}
