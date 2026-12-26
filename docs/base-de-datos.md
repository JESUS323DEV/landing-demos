# Base de datos para las demos con tienda y panel

Apuntado el 26-12-2026. Decisión pendiente de confirmar cuando se haga la base de datos.

## Pregunta

Si se monta la base de datos para el panel de Brilash, ¿es solo de esa web o se puede reutilizar para otras?

## Respuesta

Se puede reutilizar. Dos formas:

**Un proyecto de Supabase para todas las webs (recomendado al principio)**
- Todas las tablas llevan una columna `negocio` (o `slug`) que dice a qué web pertenece cada fila.
- Las reglas de seguridad (RLS) hacen que cada dueño solo vea y toque las filas de su negocio.
- El panel es el mismo código para todos. Solo cambian los datos y el login.
- Ventajas: más barato y se mantiene una sola vez.
- Riesgos: un fallo en RLS dejaría a un cliente ver datos de otro. Si un cliente se va, hay que exportar solo sus filas.

**Un proyecto de Supabase por cliente**
- Datos aislados, entregar o borrar es limpio.
- Hay que crear y mantener un proyecto por cliente, el plan gratuito tiene límite de proyectos y cada cambio de esquema se repite en todos.

Recomendación: un solo proyecto con columna `negocio` mientras haya pocos clientes pequeños (como en Mostraq). Si un cliente grande exige base propia, se separa entonces.

## Para que sirva a varias webs

- Todas las tablas (productos, pedidos, stock, reseñas) llevan `negocio` desde el principio.
- El panel no debe tener nada de Brilash escrito dentro. Ya se cumple: `PanelPage` lee todo de la config de la demo (`demo.tienda`, `demo.panel`).
- Decidir esto antes de crear las tablas, porque añadir `negocio` después es más molesto.

## Estado actual

- El panel de Brilash (`/demo/brilash/panel`) es una simulación con localStorage, sin base de datos (`lib/catalogo.js`).
- Supabase lo ejecuta Jesús; Claude solo pasa el SQL.
- Fases previstas: 1) productos, fotos y login del dueño; 2) stock visible; 3) pedidos guardados y stock que baja; 4) cuentas de clientes y reseñas de compra verificada.
