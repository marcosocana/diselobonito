# diselobonito

Proyecto web completo para **diselobonito.site**, una plataforma de experiencias QR emocionales y románticas.

La aplicación incluye:

- Landing pública one page con enfoque premium y responsive
- Dashboard privado con catálogo de experiencias
- Editor visual con preview móvil en vivo
- Página pública por experiencia en `/e/[slug]`
- Generación de QR en PNG y SVG
- Base de datos y RLS listos para Supabase

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- UI inspirada en shadcn
- Supabase + Supabase Auth
- React Hook Form + Zod
- Framer Motion
- `qrcode`

## Primer arranque

1. Copia `.env.example` a `.env.local`
2. Ajusta como mínimo:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

3. Instala dependencias:

```bash
npm install
```

4. Ejecuta el entorno local:

```bash
npm run dev
```

## Rutas principales

- `/` landing pública
- `/login` acceso
- `/register` registro
- `/dashboard` panel privado
- `/dashboard/experiences/new` editor de nueva experiencia
- `/dashboard/experiences/[id]` edición de una experiencia demo
- `/e/[slug]` experiencia pública

## Estado funcional actual

La app está preparada para funcionar de dos maneras:

- `modo demo`: si no hay variables de Supabase, el dashboard, el editor y las páginas públicas cargan contenido demo coherente para poder diseñar, probar UX y enseñar producto.
- `modo conectado`: si configuras Supabase, las pantallas de login y registro usan Auth real y la base SQL queda lista para conectar persistencia completa de experiencias, bloques, galería y visitas.

## Supabase

Ejecuta estos archivos en orden:

1. [sql/schema.sql](./sql/schema.sql)
2. [sql/seed.sql](./sql/seed.sql)

### Tablas incluidas

- `profiles`
- `experiences`
- `experience_blocks`
- `experience_gallery_items`
- `themes`
- `visits`

### Qué resuelve el esquema

- Sincronización automática de `profiles` desde `auth.users`
- `updated_at` automático en experiencias
- RLS por propietario en perfiles, experiencias, bloques y galería
- Lectura pública de experiencias publicadas
- Inserción pública de visitas

## Estructura

- `app/` rutas App Router
- `components/` UI, marketing, dashboard y preview
- `data/site-content.ts` contenido demo y plantillas iniciales
- `lib/` tipos, schema del editor, helpers y Supabase
- `sql/` esquema y seed

## Siguientes pasos recomendados

- Persistir el editor en Supabase en lugar de `localStorage`
- Conectar Storage para subida real de imágenes y audio
- Añadir subida directa de archivos y selector de tema
- Registrar visitas en la carga pública de `/e/[slug]`
- Completar textos legales definitivos
