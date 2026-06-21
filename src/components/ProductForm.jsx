import { useEffect, useState } from "react";
import { categorias } from "../data/productosIniciales";

const vacio = { nombre: "", categoria: categorias[0], stock: "", precio: "" };

export default function ProductForm({ productoEditando, onGuardar, onCancelar }) {
  const [form, setForm] = useState(vacio);

  // Si llega un producto para editar, precargamos el formulario.
  useEffect(() => {
    if (productoEditando) {
      setForm(productoEditando);
    } else {
      setForm(vacio);
    }
  }, [productoEditando]);

  function manejarCambio(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function manejarEnvio(e) {
    e.preventDefault();
    if (!form.nombre.trim()) return;

    onGuardar({
      ...form,
      stock: Number(form.stock) || 0,
      precio: Number(form.precio) || 0,
    });
    setForm(vacio);
  }

  return (
    <form className="product-form" onSubmit={manejarEnvio}>
      <h2 className="product-form__titulo">
        {productoEditando ? "Editar producto" : "Agregar producto"}
      </h2>

      <div className="product-form__grid">
        <label className="campo">
          Nombre
          <input
            type="text"
            value={form.nombre}
            onChange={(e) => manejarCambio("nombre", e.target.value)}
            placeholder="Ej: Pan de molde"
            required
          />
        </label>

        <label className="campo">
          Categoría
          <select
            value={form.categoria}
            onChange={(e) => manejarCambio("categoria", e.target.value)}
          >
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          Stock
          <input
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => manejarCambio("stock", e.target.value)}
            placeholder="0"
            required
          />
        </label>

        <label className="campo">
          Precio (CLP)
          <input
            type="number"
            min="0"
            value={form.precio}
            onChange={(e) => manejarCambio("precio", e.target.value)}
            placeholder="0"
            required
          />
        </label>
      </div>

      <div className="product-form__acciones">
        <button type="submit" className="btn btn--primario">
          {productoEditando ? "Guardar cambios" : "Agregar producto"}
        </button>
        {productoEditando && (
          <button type="button" className="btn btn--ghost" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
