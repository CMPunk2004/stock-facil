import { useState } from "react";
import { categorias, generarId } from "../data/productosIniciales";

export default function BuscadorAPI({ onAgregar }) {
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  async function buscarProducto() {
    if (!busqueda.trim()) return;
    setCargando(true);
    setError(null);
    setResultados([]);

    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(busqueda)}&search_simple=1&action=process&json=1&page_size=5`
      );
      if (!res.ok) throw new Error("Error al conectar con la API.");
      const data = await res.json();

      if (!data.products || data.products.length === 0) {
        setError("No se encontraron productos con ese nombre.");
        return;
      }

      const productos = data.products
        .filter((p) => p.product_name)
        .map((p) => ({
          id: generarId(),
          nombre: p.product_name,
          categoria: categorias[0],
          stock: 10,
          precio: 990,
        }));

      if (productos.length === 0) {
        setError("No se encontraron productos con nombre válido.");
        return;
      }

      setResultados(productos);
    } catch (err) {
      setError("No se pudo conectar con la API. Verifica tu conexión.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="buscador-api">
      <h2 className="product-form__titulo">Buscar en API externa</h2>
      <p className="buscador-api__descripcion">
        Busca un producto en Open Food Facts y agrégalo al inventario.
      </p>

      <div className="buscador-api__fila">
        <input
          type="text"
          className="filter-bar__input"
          placeholder="Ej: Coca Cola, Arroz..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscarProducto()}
        />
        <button
          type="button"
          className="btn btn--primario"
          onClick={buscarProducto}
          disabled={cargando}
        >
          {cargando ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <p className="buscador-api__error">{error}</p>}

      {resultados.length > 0 && (
        <ul className="buscador-api__resultados">
          {resultados.map((p) => (
            <li key={p.id} className="buscador-api__item">
              <span>{p.nombre}</span>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  onAgregar(p);
                  setResultados([]);
                  setBusqueda("");
                }}
              >
                + Agregar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}