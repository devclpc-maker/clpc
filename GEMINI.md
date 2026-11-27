# CLPC — Sitio Web de la Comunidad Logística Portuaria Coquimbo

## Guía de Mantenimiento para Antigravity

Este archivo indica al agente cómo realizar cambios de contenido en el sitio web. La persona encargada solo necesita describir el cambio en lenguaje natural (por ejemplo: "agrega esta noticia", "actualiza el banner", "agrega a Fulano al equipo"). El agente edita el archivo correspondiente, verifica el build y hace push a GitHub.

> **Importante:** Todo el contenido editable vive en archivos separados dentro de `src/data/`. Nunca es necesario tocar componentes ni estilos para cambios de contenido.

---

## Estructura de Contenido Editable

| Qué cambiar                       | Archivo a editar                 | Formato     |
|------------------------------------|----------------------------------|-------------|
| Configuración general del sitio    | `src/data/site.ts`               | TypeScript  |
| Banner superior de avisos          | `src/data/banner.ts`             | TypeScript  |
| Pop-up / ventana emergente         | `src/data/popup.ts`              | TypeScript  |
| Noticias y eventos                 | `src/data/news.ts`               | TypeScript  |
| Equipo y gobernanza                | `src/data/team.ts`               | TypeScript  |
| Socios y actores de la comunidad   | `src/data/members.ts`            | TypeScript  |
| Mesas y grupos de trabajo          | `src/data/workingGroups.ts`      | TypeScript  |
| Documentos y guías                 | `src/data/documents.ts`          | TypeScript  |

---

## Instrucciones por Tipo de Cambio

### 1. Agregar una noticia
1. Abrir `src/data/news.ts`.
2. Agregar un nuevo objeto al arreglo `newsItems` con: `slug` (URL amigable), `title`, `date` (YYYY-MM-DD), `category` ("Operaciones" | "Encuentros" | "Comunidad" | "Internacional"), `excerpt` (resumen corto), `content` (arreglo de párrafos), y opcionalmente `featured: true`, `sourceLabel`, `sourceUrl`.
3. Las noticias se ordenan por fecha; la más reciente va primero en el arreglo.

### 2. Agregar una persona al equipo
1. Abrir `src/data/team.ts`.
2. Agregar un nuevo objeto al arreglo `teamMembers` con: `name`, `role`, `organization`, `bio`, y opcionalmente `image` (ruta relativa a `public/images/equipo/`).
3. Si se proporciona una foto, guardarla en `public/images/equipo/` optimizada (WebP, máx. 400×400px).

### 3. Agregar un socio o actor
1. Abrir `src/data/members.ts`.
2. Agregar un nuevo objeto al arreglo `communityMembers` con: `name`, `category` (usar una categoría existente o crear una nueva), `description`.

### 4. Activar / editar el banner superior
1. Abrir `src/data/banner.ts`.
2. Cambiar `active: true` para activar o `false` para ocultar.
3. Editar `badge`, `message`, `ctaText`, `ctaHref`.
4. Opcionalmente definir `expiresAt: "YYYY-MM-DD"` para que se oculte automáticamente.

### 5. Activar / editar el pop-up
1. Abrir `src/data/popup.ts`.
2. Cambiar `active: true` para activar o `false` para desactivar.
3. Cambiar `id` cada vez que se quiera mostrar a usuarios que ya lo cerraron.
4. Editar `title`, `body`, `ctaText`, `ctaHref`, `secondaryText`.
5. Opcionalmente definir `expiresAt`.

### 6. Agregar un documento
1. Abrir `src/data/documents.ts`.
2. Agregar un nuevo objeto con: `title`, `author`, `year`, `category`, `description`, y opcionalmente `fileUrl` (ruta relativa a `public/docs/archivo.pdf`).
3. Si hay un PDF, guardarlo en `public/docs/`.

---

## Verificación antes de publicar

Antes de hacer commit y push:
1. Ejecutar `npm run build` para verificar que no haya errores de compilación.
2. Revisar que el contenido editado sea correcto.
3. Hacer `git add .`, `git commit -m "descripción del cambio"`, `git push origin main`.

## Stack Técnico
- **Framework:** Astro 5 (generador de sitios estáticos)
- **Estilos:** Tailwind CSS 4
- **Hosting:** Cloudflare Pages (despliegue automático desde `main`)
- **Formulario:** Web3Forms (o fallback mailto) → llega al correo devclpc@gmail.com
- **Repositorio:** https://github.com/devclpc-maker/clpc

## Paleta de Colores (extraída del logo CLPC)
- Navy principal: `#232b76` / Navy oscuro: `#14194a` / Navy profundo: `#0b0f33`
- Verde CLPC: `#7bb82d` / Verde claro: `#8cc63f`
- Tierra: `#8c5230`
- Superficie: `#f8fafc`
