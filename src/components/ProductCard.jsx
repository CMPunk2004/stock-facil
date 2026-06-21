import { STOCK_BAJO_UMBRAL } from "../data/productosIniciales";

function formatoCLP(numero) {
  return numero.toLocaleString("es-CL");
}

export default function ProductCard({ producto, onEditar, onEliminar }) {
  const stockBajo = producto.stock <= STOCK_BAJO_UMBRAL;

  return (
    <article className={`tag-card ${stockBajo ? "tag-card--bajo" : ""}`}>
      <div className="tag-card__hole" aria-hidden="true" />

      <p className="tag-card__categoria">{producto.categoria}</p>
      <h3 className="tag-card__nombre">{producto.nombre}</h3>

      <p className="tag-card__precio">${formatoCLP(producto.precio)}</p>

      <div className="tag-card__stock">
        <span className={`stock-pill ${stockBajo ? "stock-pill--bajo" : ""}`}>
          {stockBajo ? "Stock bajo" : "En stock"} · {producto.stock} un.
        </span>
      </div>

      <div className="tag-card__acciones">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => onEditar(producto)}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--peligro"
          onClick={() => onEliminar(producto.id)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}
