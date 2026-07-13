import { useEffect, useState } from "react";
import { categorias } from "../data/productosIniciales";

const vacio = { nombre: "", categoria: categorias[0], stock: "", precio: "" };

export default function ProductForm({ productoEditando, onGuardar, onCancelar }) {
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (productoEditando) {
      setForm(productoEditando);
    } else {
      setForm(vacio);
    }
    setErrores({});
  }, [productoEditando]);

  function validar(datos) {
    const nuevosErrores = {};
    if (!datos.nombre.trim()) {
      nuevosErrores.nombre = "El nombre no puede estar vacío.";
    } else if (datos.nombre.trim().length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres.";
    }
    if (datos.stock === "" || Number(datos.stock) < 0) {
      nuevosErrores.stock = "El stock debe ser 0 o mayor.";
    }
    if (datos.precio === "" || Number(datos.precio) <= 0) {
      nuevosErrores.precio = "El precio debe ser mayor a 0.";
    }
    return nuevosErrores;
  }

  function manejarCambio(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    if (errores[campo]) {
      setErrores((prev) => ({ ...prev, [campo]: null }));
    }
  }

  function manejarEnvio(e) {
    e.preventDefault();
    const nuevosErrores = validar(form);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    onGuardar({
      ...form,
      nombre: form.nombre.trim(),
      stock: Number(form.stock),
      precio: Number(form.precio),
    });
    setForm(vacio);
    setErrores({});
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
            className={errores.nombre ? "input--error" : ""}
          />
          {errores.nombre && <span className="campo__error">{errores.nombre}</span>}
        </label>

        <label className="campo">
          Categoría
          <select
            value={form.categoria}
            onChange={(e) => manejarCambio("categoria", e.target.value)}
          >
            {categorias.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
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
            className={errores.stock ? "input--error" : ""}
          />
          {errores.stock && <span className="campo__error">{errores.stock}</span>}
        </label>

        <label className="campo">
          Precio (CLP)
          <input
            type="number"
            min="1"
            value={form.precio}
            onChange={(e) => manejarCambio("precio", e.target.value)}
            placeholder="0"
            className={errores.precio ? "input--error" : ""}
          />
          {errores.precio && <span className="campo__error">{errores.precio}</span>}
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