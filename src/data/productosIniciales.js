// Datos de ejemplo. En evaluaciones futuras esto se reemplazará
// por persistencia real (API / base de datos).
let nextId = 7;

export const generarId = () => nextId++;

export const productosIniciales = [
  { id: 1, nombre: "Arroz 1kg", categoria: "Abarrotes", stock: 24, precio: 1390 },
  { id: 2, nombre: "Aceite vegetal 900ml", categoria: "Abarrotes", stock: 3, precio: 2590 },
  { id: 3, nombre: "Coca-Cola 1.5L", categoria: "Bebidas", stock: 18, precio: 1990 },
  { id: 4, nombre: "Agua mineral 500ml", categoria: "Bebidas", stock: 2, precio: 700 },
  { id: 5, nombre: "Papas fritas 130g", categoria: "Snacks", stock: 12, precio: 1500 },
  { id: 6, nombre: "Detergente 800g", categoria: "Aseo", stock: 5, precio: 3290 },
];

export const categorias = ["Abarrotes", "Bebidas", "Snacks", "Aseo", "Lácteos"];

export const STOCK_BAJO_UMBRAL = 5;
