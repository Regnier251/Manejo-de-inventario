## Inventarios WebApp

Aplicación web para gestionar inventarios construida íntegramente con Next.js (App Router). El frontend consume handlers internos (`app/api`) que manejan autenticación con JWT y recursos de empresa usando un almacenamiento en memoria pensado para pruebas locales.

### Tecnologías
- Next.js 16, React 19, TailwindCSS 4
- Zustand para el estado del usuario
- Handlers de Next.js para la API con JSON Web Tokens

### Requisitos
- Node.js 18 o superior
- npm (o yarn/pnpm/bun) para administrar dependencias

### Puesta en marcha
```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

### Estructura principal
- `app/` páginas, layouts y handlers de la API
- `lib/api/` utilidades para consumir la API interna
- `lib/stores/` stores de Zustand (autenticación y registro)
- `public/` recursos estáticos

### Próximos pasos sugeridos
- Sustituir el almacenamiento en memoria por una base de datos real (ej. SQL Server + Prisma)
- Proteger el secreto de JWT mediante variables de entorno (`AUTH_SECRET`)
- Añadir pruebas automatizadas y pipeline de despliegue

### Quick Overview (EN)
- `app/(auth)` → login/register screens connected to auth store.
- `lib/stores/auth-store.ts` → keeps JWT + user info in localStorage.
- `app/api/auth/*` → handles register, login, me; tokens are HMAC (HS256).
- `lib/server/data-store.ts` → in-memory users/companies (reset on restart).
- `app/api/company/me` → secured endpoint to read/update company profile.
- `lib/api/client.ts` → helper to call API routes with optional bearer token.
- Set `AUTH_SECRET` env var in production.
