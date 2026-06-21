import { categorias } from "../data/productosIniciales";

export default function FilterBar({
  busqueda,
  setBusqueda,
  categoriaFiltro,
  setCategoriaFiltro,
  soloStockBajo,
  setSoloStockBajo,
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        className="filter-bar__input"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <select
        className="filter-bar__select"
        value={categoriaFiltro}
        onChange={(e) => setCategoriaFiltro(e.target.value)}
      >
        <option value="">Todas las categorías</option>
        {categorias.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <label className="filter-bar__check">
        <input
          type="checkbox"
          checked={soloStockBajo}
          onChange={(e) => setSoloStockBajo(e.target.checked)}
        />
        Solo stock bajo
      </label>
    </div>
  );
}
