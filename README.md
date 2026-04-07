# diselobonito

Plataforma web para crear experiencias QR emocionales y románticas.

## Características

- Landing one page pública con secciones de producto, ocasiones, plantillas, opiniones y FAQ.
- Panel privado para gestionar experiencias QR.
- Editor visual preparado para añadir fotos, música, mensajes y bloques emocionales.
- Páginas públicas de experiencia bajo `/e/[slug]`.
- Integración con Supabase Auth, Storage y base de datos.
- Responsive mobile-first y estilo premium.

## Stack técnico

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Supabase
- React Hook Form
- Zod
- Framer Motion
- `clsx`

## Configuración

1. Copia `.env.example` a `.env.local`
2. Rellena `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Instala dependencias:

```bash
npm install
```

4. Ejecuta el proyecto:

```bash
npm run dev
```

## Supabase

Ejecuta `sql/schema.sql` en tu proyecto Supabase para crear las tablas y las políticas de acceso.

Crea plantillas iniciales con `sql/seed.sql`.

### Modelo de datos

- `profiles`
- `experiences`
- `experience_blocks`
- `experience_gallery_items`
- `themes`
- `visits`

## Rutas principales

- `/` - Landing pública
- `/login` - Inicio de sesión
- `/register` - Registro
- `/dashboard` - Panel privado
- `/e/[slug]` - Página pública de experiencia

## Notas

- El dashboard y la autenticación usan el cliente de Supabase desde el frontend.
- Puedes ampliar el editor y la gestión de bloques con nuevos componentes de UI.
- El diseño busca una estética cálida, íntima y premium sin ser cursi.
