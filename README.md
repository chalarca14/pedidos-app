# Pedidos en línea

App web para que las tiendas de una distribuidora (ficticia) hagan sus pedidos desde el celular, en lugar de WhatsApp y Excel.

## Tecnologías
- **Frontend:** React 19 + TypeScript + Vite
- **Backend:** Node.js 24 + Express 5 + TypeScript
- **Base de datos:** MySQL 8.4
- **Infraestructura:** Docker Compose y GitHub Actions (CI)

## Cómo ejecutar con Docker
1. Copia `.env.example` como `.env` y cambia los valores.
2. Ejecuta `docker compose up --build`.
3. Abre http://localhost:8080

Usuario de prueba: `tienda@demo.com` / `Tienda123*`

## Cómo ejecutar sin Docker
1. Ejecuta `db/01-schema.sql` y `db/02-seed.sql` en MySQL.
2. Copia `api/.env.example` como `api/.env` y completa los valores.
3. En `api`: `npm install` y `npm run dev`
4. En `web`: `npm install` y `npm run dev`
5. Abre http://localhost:5173

## Endpoints
| Método | Ruta | Token | Descripción |
|---|---|---|---|
| POST | /login | No | Inicia sesión y devuelve un JWT |
| GET | /productos | Sí | Catálogo con precio en COP y USD |
| POST | /pedidos | Sí | Crea un pedido y descuenta el stock |
| GET | /reportes/top-productos | Sí | Los 5 productos más vendidos |
| GET | /health | No | Verifica la API y la base de datos |

## Arquitectura
Cliente-servidor en tres capas. La API es un monolito modular:
`ruta → controlador → servicio → repositorio`.

## Decisiones
- El pedido usa una transacción con `SELECT ... FOR UPDATE`: o se guarda todo o nada, y nunca se vende stock que no existe.
- `precio_unitario` guarda el precio del momento de la compra.
- Contraseñas con Argon2id, sesión con JWT y secretos en variables de entorno.
- Validación de datos con Zod y límite de intentos fallidos en el login.
- La tasa COP a USD se guarda en memoria una hora; si el servicio falla, se muestra solo COP.
- La app se conecta a MySQL con un usuario de permisos mínimos.

## Pruebas
En `api`: `npm test`. El CI compila `api` y `web` y ejecuta las pruebas en cada Pull Request.

## Flujo de trabajo
`feat/...` → Pull Request a `develop` → `main` con el código probado.

Tasas de cambio: [Rates By Exchange Rate API](https://www.exchangerate-api.com)