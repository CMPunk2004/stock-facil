import { useMemo, useState, useEffect } from "react";
import "./App.css";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import FilterBar from "./components/FilterBar";
import BuscadorAPI from "./components/BuscadorAPI";
import { productosIniciales, generarId, STOCK_BAJO_UMBRAL } from "./data/productosIniciales";

const STORAGE_KEY = "stockfacil_productos";

function cargarProductos() {
  try {
    const datos = localStorage.getItem(STORAGE_KEY);
    return datos ? JSON.parse(datos) : productosIniciales;
  } catch {
    return productosIniciales;
  }
}

export default function App() {
  const [productos, setProductos] = useState(cargarProductos);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("");
  const [soloStockBajo, setSoloStockBajo] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
  }, [productos]);

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideTexto = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCategoria = !categoriaFiltro || p.categoria === categoriaFiltro;
      const coincideStock = !soloStockBajo || p.stock <= STOCK_BAJO_UMBRAL;
      return coincideTexto && coincideCategoria && coincideStock;
    });
  }, [productos, busqueda, categoriaFiltro, soloStockBajo]);

  const totalStockBajo = useMemo(
    () => productos.filter((p) => p.stock <= STOCK_BAJO_UMBRAL).length,
    [productos]
  );

  function guardarProducto(datos) {
    if (productoEditando) {
      setProductos((prev) =>
        prev.map((p) => (p.id === productoEditando.id ? { ...datos, id: p.id } : p))
      );
      setProductoEditando(null);
    } else {
      setProductos((prev) => [...prev, { ...datos, id: generarId() }]);
    }
  }

  function eliminarProducto(id) {
    setProductos((prev) => prev.filter((p) => p.id !== id));
    if (productoEditando?.id === id) setProductoEditando(null);
  }

  function agregarDesdeAPI(producto) {
    setProductos((prev) => [...prev, { ...producto, id: generarId() }]);
  }

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__eyebrow">Minimarket Don Carlos</p>
        <h1 className="app__titulo">Stock Fácil</h1>
        <p className="app__subtitulo">
          Control de inventario simple para tu tienda de barrio.
        </p>
        <div className="app__resumen">
          <span>{productos.length} productos en total</span>
          <span className="app__resumen-separador">·</span>
          <span className={totalStockBajo > 0 ? "texto-alerta" : ""}>
            {totalStockBajo} con stock bajo
          </span>
        </div>
      </header>

      <main className="app__main">
        <section className="app__columna-form">
          <ProductForm
            productoEditando={productoEditando}
            onGuardar={guardarProducto}
            onCancelar={() => setProductoEditando(null)}
          />
          <div style={{ marginTop: "24px" }}>
            <BuscadorAPI onAgregar={agregarDesdeAPI} />
          </div>
        </section>

        <section className="app__columna-lista">
          <FilterBar
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoriaFiltro={categoriaFiltro}
            setCategoriaFiltro={setCategoriaFiltro}
            soloStockBajo={soloStockBajo}
            setSoloStockBajo={setSoloStockBajo}
          />
          <ProductList
            productos={productosFiltrados}
            onEditar={setProductoEditando}
            onEliminar={eliminarProducto}
          />
        </section>
      </main>
    </div>
  );
}