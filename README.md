# Stock Fácil

Aplicación SPA (React + Vite) para el control de inventario de un minimarket de barrio.
Proyecto desarrollado para la Evaluación 3: Desarrollo Inicial de una SPA con React + Vite
e Integración de IA.

## Cliente y problemática

- **Cliente:** Minimarket "Don Carlos" (ficticio), una tienda de barrio que vende productos
  de primera necesidad (abarrotes, bebidas, snacks, aseo).
- **Contexto:** Don Carlos administra su tienda de forma manual, anotando el stock en un
  cuaderno.
- **Problemática:** la falta de un sistema digital genera errores de stock, pérdida de tiempo
  buscando información y dificultad para decidir qué reponer.
- **Objetivo:** una SPA que permita visualizar el inventario, filtrarlo y administrarlo de
  forma simple, dejando la base para futuras evaluaciones (persistencia, ventas, reportes).

## Descripción de la solución

"Stock Fácil" muestra el inventario del minimarket en tarjetas tipo etiqueta de precio,
permite **crear, consultar, modificar y eliminar** productos (en memoria, sin persistencia
todavía), y filtrar por nombre, categoría o productos con stock bajo.

## Funcionalidades propuestas

- Agregar nuevos productos (nombre, categoría, stock, precio).
- Editar productos existentes.
- Eliminar productos.
- Buscar productos por nombre.
- Filtrar por categoría.
- Marcar y filtrar productos con stock bajo (umbral configurable).
- (Futuro) Persistencia real de datos mediante una fuente de datos externa — ver
  `docs/puntos-6-7.md`, sección 6.

## Estructura del proyecto

```
stock-facil/
├── src/
│   ├── components/
│   │   ├── ProductCard.jsx    # Tarjeta individual de producto
│   │   ├── ProductList.jsx    # Grilla de productos
│   │   ├── ProductForm.jsx    # Formulario crear/editar
│   │   └── FilterBar.jsx      # Búsqueda y filtros
│   ├── data/
│   │   └── productosIniciales.js  # Datos de ejemplo y constantes
│   ├── App.jsx                # Estado central y composición
│   ├── App.css                # Identidad visual
│   ├── index.css              # Reset base
│   └── main.jsx                # Punto de entrada
├── docs/
│   └── puntos-6-7.md          # Planificación de integración externa y uso de IA
└── index.html
```

## Evidencia del uso de IA

Ver el detalle completo (prompts, recomendaciones, ajustes y decisiones) en
[`docs/puntos-6-7.md`](./docs/puntos-6-7.md), sección 7.

## Explicación general del avance realizado

En esta evaluación se definió el cliente y la problemática, se creó el proyecto base con
React + Vite, se construyeron los componentes reutilizables (`ProductCard`, `ProductList`,
`ProductForm`, `FilterBar`), se implementó el manejo de estado con Hooks (`useState`,
`useMemo`) para controlar formularios, filtros y datos dinámicos, y se dejó funcionando un
CRUD completo **en memoria** (sin persistencia todavía, tal como corresponde a esta etapa).
También se planificó cómo y por qué la aplicación necesitará conectarse a una fuente de datos
externa en evaluaciones futuras.

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

## Tecnologías

- React 19
- Vite
- CSS puro (sin librerías de UI)
