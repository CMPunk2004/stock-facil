# 6. Planificación de integración externa

**Qué tipo de información necesitará obtener:**
La aplicación necesitará conectarse a una fuente de datos externa que entregue el catálogo
real de productos del minimarket (nombre, categoría, precio, stock) y, más adelante, un
registro de las ventas realizadas. Esto podría ser una base de datos propia (ej. Firebase,
Supabase o una API REST construida con Node) o, eventualmente, un sistema de punto de venta
(POS) ya existente del negocio.

**Por qué la aplicación requiere información externa:**
Actualmente los productos viven como datos de ejemplo dentro del código (`productosIniciales.js`)
y se pierden al recargar la página. Para que "Stock Fácil" sea una herramienta real para Don
Carlos, el inventario debe reflejar el estado verdadero de la tienda en cualquier momento,
y los cambios (agregar, editar, eliminar, vender) deben quedar guardados de forma permanente.

**Cómo esa información aportará valor a la solución:**
Conectar a una fuente de datos externa permitirá que Don Carlos use la aplicación día a día sin
perder información, que múltiples personas (por ejemplo, un empleado) puedan ver el mismo
inventario actualizado, y que en el futuro se puedan generar reportes de ventas o alertas de
reposición basadas en datos reales y no en información de ejemplo.

No se implementa la conexión en esta etapa, tal como indica el enunciado. El proyecto ya está
preparado para ese cambio: toda la lógica de productos está aislada en `App.jsx` y `data/`,
por lo que reemplazar el arreglo en memoria por llamadas a una API no requerirá rehacer los
componentes visuales.

---

# 7. Uso de Inteligencia Artificial

Se utilizó Claude (Anthropic) como apoyo durante el desarrollo, principalmente para definir
la idea de proyecto y planificar la estructura técnica. A continuación se documenta el proceso.

## Prompts utilizados (resumen del proceso real)

1. *"no se, no se me ocurre nada"* — al no tener clara la idea de proyecto.
2. Selección guiada de preferencias: tipo de cliente (negocio local) y nivel de complejidad
   (simple y clara).
3. *"la tercera"* — elección de la idea de "Stock Fácil" entre 3 propuestas recibidas.
4. *"ambos lucen interesantes"* — pidiendo tanto el diseño de componentes/estado como la
   implementación del proyecto.
5. *"osea esta listo todo o falta algo"* — para verificar qué requerimientos del enunciado
   faltaban por cubrir.

## Recomendaciones obtenidas

- Tres propuestas de proyecto para negocio local (gimnasio, restaurante, tienda de barrio),
  cada una con cliente, problemática y objetivo definidos.
- Un diseño de componentes (`ProductCard`, `ProductList`, `ProductForm`, `FilterBar`) y de
  estado (`productos`, `busqueda`, `categoriaFiltro`, `productoEditando`) antes de escribir
  código.
- Estructura de carpetas (`components/`, `data/`) y separación entre lógica (App.jsx) e
  interfaz (componentes).
- Una propuesta de identidad visual (tarjetas estilo "etiqueta de precio") en lugar de un
  diseño genérico.

## Ajustes realizados por el estudiante

- Se eligió específicamente la idea de "Tienda de barrio / control de inventario" por sobre
  las otras dos propuestas.
- Se optó por una versión simple en vez de una con muchas funcionalidades adicionales.
- Se pidió completar tanto la planificación como la construcción real del proyecto, en lugar
  de quedarse solo en el diseño teórico.

## Decisiones tomadas a partir de las sugerencias recibidas

- Se aceptó la separación de componentes propuesta (un componente por responsabilidad:
  tarjeta, lista, formulario, filtros) en lugar de un único componente monolítico.
- Se aceptó mantener el CRUD solo en memoria (useState) en esta etapa, dejando la persistencia
  real para la siguiente evaluación, según lo que pide el enunciado.
- Se decidió documentar explícitamente en el README cómo se usó la IA, evidenciando que fue
  un apoyo al aprendizaje (definición de estructura y buenas prácticas) y no un reemplazo del
  trabajo: el alumno tomó las decisiones finales sobre qué idea desarrollar y qué alcance tendría.
