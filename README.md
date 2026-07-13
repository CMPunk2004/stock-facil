## Integración con API externa

Se integró la API pública **Open Food Facts** (`https://world.openfoodfacts.org`) mediante
solicitudes HTTP con `fetch`. Permite buscar productos reales por nombre y agregarlos
directamente al inventario. Se implementó manejo de errores para conexión fallida y
búsquedas sin resultados.

## Evidencia del uso de IA

Se utilizó Claude (Anthropic) como apoyo durante todo el desarrollo. Los prompts,
recomendaciones, ajustes y decisiones están documentados en
[`docs/puntos-6-7.md`](./docs/puntos-6-7.md).

**Evaluación 4 — prompts principales utilizados:**
- Solicitud de implementar localStorage para persistencia de datos.
- Solicitud de agregar validaciones al formulario (nombre, stock, precio).
- Solicitud de integrar una API externa para búsqueda de productos reales.
- Decisión propia: elegir Open Food Facts por ser pública, gratuita y relevante al contexto
  del minimarket.

## Explicación general del avance realizado

En la Evaluación 3 se construyó la base del proyecto (componentes, estado, CRUD en memoria).
En la Evaluación 4 se agregó persistencia real con localStorage, validaciones completas en
el formulario, integración con la API externa Open Food Facts mediante fetch HTTP, y manejo
de errores ante fallos de conexión o búsquedas sin resultados.

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

## Tecnologías

- React 19
- Vite
- CSS puro (sin librerías de UI)
- localStorage para persistencia
- Open Food Facts API para información externa