import { LISTA } from '../data/lista.js'
import { CATS, ESTADOS, pasa } from '../utils.js'

const CAMPO = { cat: 'categoria', est: 'estado', mar: 'marca' }

export default function Filtros({ filtros, setFiltros, limpiar, total, cerrar }) {
  const marcas = [...new Set(LISTA.map(x => x.marca))].sort()
  return (
    <div className="clear-both pt-6">
      <h2 className="mb-2 text-[13px] font-medium">Filtros</h2>
      <Seccion titulo="Categoría" k="cat" todos="todas" opciones={CATS} filtros={filtros} setFiltros={setFiltros} />
      <Seccion titulo="Estado" k="est" todos="todos" opciones={ESTADOS} filtros={filtros} setFiltros={setFiltros} />
      <Seccion titulo="Marca" k="mar" todos="todas" opciones={marcas} filtros={filtros} setFiltros={setFiltros} />
      <div className="mt-8 grid grid-cols-2 gap-2">
        <button onClick={limpiar} className="border border-fg py-3">Limpiar</button>
        <button onClick={cerrar} className="border border-fg bg-fg py-3 text-bg">Ver {total} artículos</button>
      </div>
    </div>
  )
}

function Seccion({ titulo, k, todos, opciones, filtros, setFiltros }) {
  // Cuántos artículos hay en cada opción, respetando los otros filtros
  const n = o => LISTA.filter(it => pasa(it, filtros, k) && (o === todos || it[CAMPO[k]] === o)).length
  return (
    <>
      <h3 className="mt-6 mb-2 text-[10px] text-mute">{titulo}</h3>
      {[todos, ...opciones].filter(o => o === todos || n(o)).map(o => {
        const on = filtros[k] === o
        return (
          <button key={o} onClick={() => setFiltros({ ...filtros, [k]: o })}
            className={`flex w-full justify-between border-t border-line py-2.5 text-left ${on ? 'text-fg' : 'text-mute hover:text-fg'}`}>
            <span>{on && <span className="mr-1 align-middle text-[8px]">●</span>}{o}</span>
            <span>{n(o)}</span>
          </button>
        )
      })}
    </>
  )
}
