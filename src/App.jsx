import { useEffect, useMemo, useState } from 'react'
import { LISTA } from './data/lista.js'
import { MARCAS } from './data/marcas.js'
import { TIENDAS } from './data/tiendas.js'
import { ordenar, pasa } from './utils.js'
import Header from './components/Header.jsx'
import Lista from './components/Lista.jsx'
import Guia from './components/Guia.jsx'
import Tiendas from './components/Tiendas.jsx'
import Panel from './components/Panel.jsx'
import Detalle from './components/Detalle.jsx'
import Filtros from './components/Filtros.jsx'
import Footer from './components/Footer.jsx'

export const VISTAS = ['lista', 'guía de marcas', 'tiendas']
const SIN_FILTROS = { cat: 'todas', est: 'todos', mar: 'todas' }

export default function App() {
  const [vista, setVista] = useState('lista')
  const [filtros, setFiltros] = useState(SIN_FILTROS)
  const [panel, setPanel] = useState(null) // null | { tipo: 'item', i } | { tipo: 'filtros' }

  const items = useMemo(
    () => LISTA.map((it, i) => ({ ...it, i })).filter(it => pasa(it, filtros)).sort(ordenar),
    [filtros],
  )
  const activos = Object.keys(SIN_FILTROS).filter(k => filtros[k] !== SIN_FILTROS[k]).length

  const cerrar = () => setPanel(null)
  useEffect(() => {
    const esc = e => e.key === 'Escape' && cerrar()
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [])

  const cuenta =
    vista === 'lista' ? `${String(items.length).padStart(2, '0')} artículos`
    : vista === 'tiendas' ? `${TIENDAS.oficiales.length + TIENDAS.usado.length} tiendas`
    : `${MARCAS.length} marcas`

  return (
    <>
      <Header vista={vista} setVista={v => { setVista(v); window.scrollTo(0, 0) }} cuenta={cuenta} />
      <main className="px-4 pb-20 pt-4 sm:px-8 sm:pt-6">
        {vista === 'lista' && (
          <Lista items={items} activos={activos} abrirFiltros={() => setPanel({ tipo: 'filtros' })} abrir={i => setPanel({ tipo: 'item', i })} />
        )}
        {vista === 'guía de marcas' && <Guia />}
        {vista === 'tiendas' && <Tiendas />}
      </main>
      {vista === 'lista' && <Footer />}
      <Panel abierto={!!panel} cerrar={cerrar}>
        {panel?.tipo === 'item' && <Detalle it={LISTA[panel.i]} />}
        {panel?.tipo === 'filtros' && (
          <Filtros filtros={filtros} setFiltros={setFiltros} limpiar={() => setFiltros(SIN_FILTROS)} total={items.length} cerrar={cerrar} />
        )}
      </Panel>
    </>
  )
}
