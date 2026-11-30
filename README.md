# Brooklyn | Coffee & Bakery

Sistema de venta de productos de pastelería y panadería: catálogo, carrito, compra con control de stock y gestión de pedidos.

## Estructura

- `Backend/`: API REST con Express (rutas, controladores, servicios, repositorios, modelos, middlewares, excepciones, respuestas y enums). Los datos se guardan en memoria.
- `Frontend/`: aplicación React (Vite).
- `docs/diagrama-de-clases.md`: diagrama de clases del dominio.

## Cómo ejecutarlo

Se necesita Node.js 18 o superior.

```
cd Backend
npm install
npm start
```

```
cd Frontend
npm install
npm run dev
```

El backend escucha en `http://localhost:3000` y el frontend en `http://localhost:5173`. Para usar otro puerto de la API, crear `Frontend/.env` con `VITE_API_URL=http://localhost:PUERTO/api`.

Como los datos viven en memoria, se reinician cada vez que se reinicia el backend. Al iniciar hay productos de ejemplo y un usuario administrador:

- Administrador: `admin@brooklyn.com` / `admin123`
- Los clientes se registran desde la aplicación.

## Funcionalidades

- Registro, inicio y cierre de sesión (token Bearer).
- Catálogo de productos con filtro por categoría.
- Carrito de compras: agregar, modificar cantidades y quitar productos.
- Confirmación de compra: valida stock y descuenta las unidades.
- Mis pedidos: consulta y cancelación (los productos vuelven al stock).
- Gestión de productos (solo administrador): alta, edición y baja.

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | Público |
| POST | `/api/auth/login` | Público |
| POST | `/api/auth/logout` | Autenticado |
| GET | `/api/auth/me` | Autenticado |
| GET | `/api/categorias` | Público |
| GET | `/api/productos`, `/api/productos/:id` | Público |
| POST, PUT, DELETE | `/api/productos`, `/api/productos/:id` | Administrador |
| GET | `/api/pedidos`, `/api/pedidos/:id` | Autenticado (solo los propios) |
| POST | `/api/pedidos` | Autenticado |
| PATCH | `/api/pedidos/:id/cancelar` | Autenticado |

Todas las respuestas tienen el formato `{ "success": true, "data": ... }` o `{ "success": false, "message": "..." }`.

## Reglas de negocio (validadas en el backend)

- Datos obligatorios, formato de email y contraseña de al menos 6 caracteres.
- No se repite el email de un cliente ni el nombre de un producto.
- Solo el administrador modifica el catálogo.
- No se puede comprar más que el stock disponible ni un producto inexistente.
- Un pedido solo puede verlo y cancelarlo su dueño, y solo una vez.
