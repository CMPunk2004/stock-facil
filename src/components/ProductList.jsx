import ProductCard from "./ProductCard";

export default function ProductList({ productos, onEditar, onEliminar }) {
  if (productos.length === 0) {
    return (
      <div className="estado-vacio">
        <p>No hay productos que coincidan con la búsqueda o el filtro.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {productos.map((producto) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  );
}
