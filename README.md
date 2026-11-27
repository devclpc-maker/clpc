# CLPC — Comunidad Logística Portuaria Coquimbo

Sitio web institucional de la **Comunidad Logística Portuaria Coquimbo (CLPC)**, instancia de articulación público-privada constituida el 26 de septiembre de 2017 para potenciar la competitividad, eficiencia y sostenibilidad de la cadena logística del Puerto de Coquimbo.

## 🚀 Stack

| Componente    | Tecnología                     |
|---------------|--------------------------------|
| Framework     | [Astro 5](https://astro.build) |
| Estilos       | [Tailwind CSS 4](https://tailwindcss.com) |
| Hosting       | [Cloudflare Pages](https://pages.cloudflare.com) |
| Formulario    | [Web3Forms](https://web3forms.com) / mailto fallback |
| Repositorio   | GitHub (`devclpc-maker/clpc`)  |

## 📁 Estructura

```
src/
├── data/           ← Contenido editable (noticias, equipo, banner, popup, socios, docs)
├── components/     ← Componentes reutilizables (Header, Footer, Banner, Popup, Formulario)
├── layouts/        ← Layout base del sitio
├── pages/          ← Páginas (index, nosotros, comunidad, noticias, documentos, contacto)
└── styles/         ← Estilos globales y tema Tailwind
public/
├── images/         ← Logo e imágenes estáticas
└── docs/           ← PDFs descargables
```

## 🛠 Desarrollo Local

```bash
npm install       # Instalar dependencias
npm run dev       # Servidor local (http://localhost:4321)
npm run build     # Compilar para producción
npm run preview   # Previsualizar build
```

## 📝 Mantenimiento

Consulta [`GEMINI.md`](./GEMINI.md) para instrucciones detalladas sobre cómo agregar noticias, miembros del equipo, socios, banners, pop-ups y documentos.

## 📄 Licencia

Contenido © Comunidad Logística Portuaria Coquimbo (CLPC). Todos los derechos reservados.
