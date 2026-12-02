# E-commerce Frontend (dwf-m10)

Frontend de e-commerce construido con **Next.js (App Router)** y **TypeScript**, basado en el diseño de Figma `dwf-m10-desafío` y conectado a la API REST desplegada en Vercel.

## Base URL producción (Vercel): `https://ecommerce-frontend-six-smoky.vercel.app/`

## Rutas implementadas

- `/` — Página de inicio con buscador y productos destacados
- `/signin` — Login passwordless en dos pasos (email + código de verificación)
- `/profile` — Edición de perfil (`Nombre Completo`, `Dirección`, `Teléfono`) e historial de órdenes
- `/search?q={query}` — Búsqueda de productos con paginación (`ver más >`)
- `/item/{itemId}` — Detalle del producto con botón de compra
- `/checkout/{itemId}` — Confirmación de compra e inicio de pago con Mercado Pago
- `/thanks` — Confirmación post-pago (también accesible vía `/checkout/success` desde `back_urls` de Mercado Pago)
- `/checkout/failure` y `/checkout/pending` — Estados alternativos de retorno de Mercado Pago
- `/logout` — Cierra la sesión y redirige a `/`

## Variables de entorno

Creá `.env.local` (o configurala en Vercel):

```env
NEXT_PUBLIC_API_BASE_URL=https://ecommerce-api-zeta-opal.vercel.app/api
```

## Desarrollo local

```bash
npm install
npm run dev
```
