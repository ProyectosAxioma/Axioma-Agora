# 🏛️ Axioma Ágora — Plantilla E-commerce & Blog para Astro

**Axioma Ágora** es una plantilla moderna, rápida y personalizable de catálogo/e-commerce con **carrito y pedidos vía WhatsApp**, **Blog integrado** y panel de administración **Keystatic CMS**, construida con **Astro**, **Tailwind CSS v4** y **DaisyUI v5**.

Desarrollada por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Agora)** bajo licencia **MIT**.

---

## ✨ Características Principales

- 🛍️ **Catálogo de Productos Dinámico:** Ordenamiento determinístico (productos disponibles primero), búsqueda por palabras clave en nombre, descripción, categorías y subcategorías, filtros por categorías, subcategorías y promociones (`% de descuento`, `2x1`, `3x2`), formato automático de precios según `SITE_LOCALE`, control de stock, galería optimizada con **lightbox**, y productos relacionados por relevancia.
- 🛒 **Carrito de Compras y Conversión por WhatsApp:** Carrito persistente en `localStorage` sincronizado automáticamente con precios, promociones, disponibilidad del catálogo vigente y entre pestañas, cálculo automático de ahorro en promociones `2x1` y `3x2`, validación de Términos y Condiciones, confirmación al vaciar y envío del pedido (o compra individual) directamente a WhatsApp.
- 📢 **Banner Promocional Global:** Anuncio superior configurable desde Keystatic con botón opcional y **fecha límite de expiración automática** (tanto en compilación como en el navegador, usando `SITE_TIMEZONE`).
- 📝 **Blog Completo con SEO y RSS:** Soporte para artículos destacados en portada, borradores (`draft`), tiempo de lectura, categorías, etiquetas, `seoTitle` y `metaDescription`, imágenes OpenGraph optimizadas, Sitemap y canal RSS ordenado (`/rss.xml`).
- 🖥️ **Panel Administrable (Keystatic CMS):** Creación y edición visual de productos, artículos y páginas institucionales (**Contacto y Redes Sociales**, **Sobre Nosotros**, **Términos y Condiciones** y **Banner Promocional**) en formato `.mdx` desde `/keystatic`.
- 🌗 **Modo Claro / Oscuro sin Parpadeos:** Sistema de temas con DaisyUI v5 (`corporate` y `business` por defecto) centralizado en `src/consts.ts`, compatible con utilidades `dark:` de Tailwind CSS, persistencia segura en `localStorage` y detección del tema del sistema.
- 🔍 **SEO Técnico y Accesibilidad:** Open Graph optimizado (`getImage`, `og:site_name`, `og:locale`), Twitter Cards, datos estructurados JSON-LD (`Store`, `Product` y `BlogPosting`), página `404` con `noindex`, `public/robots.txt`, Sitemap excluyendo `/keystatic` y navegación accesible por teclado en carrito, carruseles y menús.
- ⚙️ **Integración Continua (GitHub Actions):** Workflow listo en [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) que valida tipos (`npm run check`) y compilación (`npm run build`) automáticamente en cada `push` a `main` y `pull_request`.

---

## 🚀 Comandos del Proyecto

> **Requisitos previos:** Node.js `>=22.23.4` (ver [`.nvmrc`](./.nvmrc))

Ejecuta los siguientes comandos desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo en `http://127.0.0.1:4321` (con Keystatic activo en `/keystatic`) |
| `npm run build` | Compila el sitio para producción en `./dist/` |
| `npm run check` | Verifica tipos de TypeScript y componentes Astro (`astro check`) |
| `npm run preview` | Previsualiza localmente la versión compilada |

---

## 🎨 Guía de Personalización

### 1. Datos Globales del Sitio (`src/consts.ts`)
El primer paso para adaptar la plantilla es editar el archivo [`src/consts.ts`](./src/consts.ts):

```ts
export const SITE_TITLE = 'Axioma Ágora';
export const SITE_DESCRIPTION = 'Descripción de tu tienda para buscadores (SEO)';
export const SITE_KEYWORDS = 'tienda en línea, catálogo de productos, compras por WhatsApp';
export const SITE_PROPIETARIO = 'Proyectos Axioma'; // Autor por defecto en el blog
export const GITHUB_REPO = 'Proyectos-axioma/Axioma-Agora'; // usuario/repositorio para Keystatic
export const SITE_URL = 'https://tusitio.com'; // Dominio final de producción
export const SITE_LOCALE = 'es-MX'; // Idioma y formato de fechas/precios (ej. es-ES, es-CO, en-US)
export const SITE_TIMEZONE = 'America/Mexico_City'; // Zona horaria IANA para vigencia de promociones
export const SITE_CURRENCY = 'MXN'; // Código ISO 4217 de moneda para JSON-LD Product (ej. USD, EUR, COP)
export const SITE_CURRENCY_SYMBOL = '$'; // Símbolo mostrado junto al precio
export const CODIGO_PAIS_DEFECTO = '52'; // Prefijo automático para números locales de 10 dígitos
export const TEMA_CLARO = 'corporate';
export const TEMA_OSCURO = 'business';
```

### 2. Contacto, Redes Sociales, Páginas Institucionales y Banner Promocional (Keystatic Singletons)
Toda la información editable de la tienda se gestiona visualmente desde `/keystatic` o editando los archivos en `src/content/configuracion/`:

- **Contacto y Redes Sociales:** [`src/content/configuracion/contacto.mdx`](./src/content/configuracion/contacto.mdx) *(dirección, múltiples teléfonos/WhatsApp con selección de número principal, correo y redes sociales activas; los campos vacíos se ocultan automáticamente).*
- **Sobre Nosotros:** [`src/content/configuracion/sobre-nosotros.mdx`](./src/content/configuracion/sobre-nosotros.mdx) *(título, subtítulo, foto opcional, historia en MDX y pilares con íconos seleccionables).*
- **Términos y Condiciones:** [`src/content/configuracion/terminos.mdx`](./src/content/configuracion/terminos.mdx) *(políticas legales en MDX editables sin tocar código).*
- **Banner Promocional:** [`src/content/configuracion/promocion-tienda.mdx`](./src/content/configuracion/promocion-tienda.mdx) *(aviso superior activable en 1 clic con vencimiento automático por fecha).*

### 3. Identidad Visual (Favicon e Imagen Open Graph)
- **Favicon:** Reemplaza [`public/favicon.svg`](./public/favicon.svg) y [`public/favicon.ico`](./public/favicon.ico) con el ícono de tu marca.
- **Imagen social por defecto (Open Graph / WhatsApp):** Reemplaza [`src/assets/og-default.jpg`](./src/assets/og-default.jpg) (recomendado `1200x630 px`, JPEG/PNG). Se utiliza al compartir la portada o páginas sin foto rasterizada propia.

### 4. Gestión de Productos y Artículos
Puedes administrar el contenido de dos formas:
1. **Desde el navegador (Recomendado):** Corre `npm run dev` y entra a `http://127.0.0.1:4321/keystatic` para crear, editar o borrar productos y artículos visualmente.
2. **Directamente en archivos `.mdx`:** Edita o agrega archivos en `src/content/productos/` y `src/content/blog/`.

### 5. Estructura Principal
- `src/consts.ts`: Datos globales del sitio, configuración regional (`SITE_LOCALE`, `SITE_TIMEZONE`, moneda y prefijo telefónico) y temas claro/oscuro.
- `src/data/contacto.ts`: Lectura segura, limpieza/normalización internacional de teléfonos, validación de correo/URLs y redes activas.
- `src/data/productos.ts`: Ordenamiento determinístico del catálogo.
- `src/data/sobreNosotros.ts`: Catálogo de íconos disponibles para los pilares de *Sobre Nosotros*.
- `src/data/promocionTienda.ts`: Validación de vigencia por fecha del banner promocional.
- `src/utils/formato.ts`: Formato unificado de precios basado en `SITE_LOCALE` y `SITE_CURRENCY_SYMBOL`.
- `src/utils/texto.ts`: Normalización de texto sin acentos ni mayúsculas para categorías, filtros y productos relacionados.
- `keystatic.config.ts` y `src/content.config.ts`: Esquemas sincronizados para singletons y colecciones.
- `.github/workflows/ci.yml`: Integración continua en GitHub Actions (usa `.nvmrc` y ejecuta `npm ci`, `npm run check` y `npm run build`).
- `.editorconfig` y `.nvmrc`: Consistencia de codificación (`UTF-8`, `LF`) y versión recomendada de Node.js.

---

## ✅ Checklist antes de lanzar a producción

Si creaste tu repositorio a partir de esta plantilla (**Use this template**), revisa estos puntos antes de publicar:

- [ ] Actualizar nombre, descripción, dominio (`SITE_URL`), repositorio (`GITHUB_REPO`) y configuración regional en [`src/consts.ts`](./src/consts.ts).
- [ ] Reemplazar dirección, teléfonos/WhatsApp, correo y redes sociales en [`src/content/configuracion/contacto.mdx`](./src/content/configuracion/contacto.mdx) (o desde `/keystatic`).
- [ ] Personalizar [`src/content/configuracion/sobre-nosotros.mdx`](./src/content/configuracion/sobre-nosotros.mdx), [`src/content/configuracion/terminos.mdx`](./src/content/configuracion/terminos.mdx) y [`src/content/configuracion/promocion-tienda.mdx`](./src/content/configuracion/promocion-tienda.mdx).
- [ ] Reemplazar [`public/favicon.svg`](./public/favicon.svg), [`public/favicon.ico`](./public/favicon.ico) y [`src/assets/og-default.jpg`](./src/assets/og-default.jpg).
- [ ] Sustituir o eliminar los productos y artículos de demostración en `src/content/productos/` y `src/content/blog/` (junto con sus carpetas en `src/assets/`).
- [ ] Descomentar y actualizar la URL del `Sitemap:` en [`public/robots.txt`](./public/robots.txt).
- [ ] Actualizar el nombre/repositorio del proyecto en [`package.json`](./package.json) y, si lo deseas, el enlace de GitHub en [`src/components/Footer.astro`](./src/components/Footer.astro).
- [ ] Ejecutar `npm run check && npm run build` para confirmar que todo compila sin errores.

---

## ⚠️ Puntos de Cuidado Importantes

Antes de modificar la estructura interna de la plantilla, ten en cuenta los siguientes puntos:

### 1. Cambiar los Temas de DaisyUI (Claro / Oscuro)
Si deseas cambiar los temas `corporate` (claro) y `business` (oscuro) por otros temas de DaisyUI, solo necesitas actualizarlos en **2 lugares**:
1. [`src/styles/global.css`](./src/styles/global.css) (en el bloque `@plugin "daisyui"`).
2. [`src/consts.ts`](./src/consts.ts) (constantes `TEMA_CLARO` y `TEMA_OSCURO`; `BaseHead.astro` y `Header.astro` los leen automáticamente).

### 2. Teléfonos y WhatsApp
En el singleton **Contacto y Redes Sociales** (`src/content/configuracion/contacto.mdx`):
- Puedes escribir 10 dígitos locales (se normalizan automáticamente con `CODIGO_PAIS_DEFECTO` en [`src/consts.ts`](./src/consts.ts), `52` por defecto) o incluir el código internacional si es de otro país.
- Marca un número con **WhatsApp** y **Principal** para que el carrito, los botones de compra directa y el formulario de contacto envíen mensajes a ese número.

### 3. Sincronización entre Keystatic y Astro Content Collections
Si agregas, renombras o eliminas algún campo:
- Debes reflejar el cambio tanto en [`keystatic.config.ts`](./keystatic.config.ts) como en [`src/content.config.ts`](./src/content.config.ts).
- Todos los archivos de contenido utilizan extensión **`.mdx`**. No cambies la extensión de salida a `.md` ni uses `fields.document` (`.mdoc`) en `keystatic.config.ts`.

### 4. `public/robots.txt` y Despliegue en Producción
- Al publicar en tu dominio final, actualiza `SITE_URL` en [`src/consts.ts`](./src/consts.ts) y descomenta/actualiza la línea `Sitemap:` en [`public/robots.txt`](./public/robots.txt).
- Por defecto, en [`astro.config.mjs`](./astro.config.mjs), las integraciones `react()` y `keystatic()` solo se cargan durante `astro dev`, permitiendo compilar el sitio como 100% estático (`npm run build`) para cualquier hosting estático (Netlify, Vercel, Cloudflare Pages, etc.).
- **Nota para Cloudflare Workers (modo estático):** Si despliegas en **Cloudflare Workers** en lugar de **Cloudflare Pages**, deja el comando de compilación en `npm run build` y configura el comando de despliegue (*Deploy command*) como:
  ```bash
  npx wrangler deploy --assets=./dist --name=tu-worker --compatibility-date=2026-12-12
  ```
  Esto sube `./dist` directamente como *Static Assets* y evita que el autoconfigurador de Wrangler intente instalar `@astrojs/cloudflare` al vuelo.
- Si deseas habilitar `/keystatic` en producción (por ejemplo, en **Netlify** o **Vercel**) conectado a GitHub:
  1. Instala el adaptador correspondiente: `npx astro add netlify` o `npx astro add vercel`.
  2. En [`astro.config.mjs`](./astro.config.mjs), agrega el adaptador y mueve `react()` y `keystatic()` fuera del condicional `isDev`.
  3. Actualiza `GITHUB_REPO` y `SITE_URL` en [`src/consts.ts`](./src/consts.ts).
  4. Configura las variables de entorno listadas en [`.env.example`](./.env.example) (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`).

---

## 📄 Licencia y Atribución (MIT)

Este proyecto se distribuye bajo la **Licencia MIT**. Eres libre de usar, copiar, modificar y distribuir esta plantilla para proyectos personales o comerciales.

### 🔗 Sobre el icono de GitHub en el Footer
En [`src/components/Footer.astro`](./src/components/Footer.astro), el icono de GitHub apunta por defecto a `https://github.com/Proyectos-axioma/Axioma-Agora` como firma del autor original. Puedes actualizarlo a tu propio repositorio usando `GITHUB_REPO` desde `../consts` o retirarlo libremente si tu proyecto es privado.

---

## 🙌 Créditos, Transparencia y Agradecimientos

- Creado y mantenido por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Agora)**.
- Construido inicialmente a partir de la plantilla oficial **[Astro Starter Kit: Blog](https://github.com/withastro/astro/tree/main/examples/blog)** (bajo licencia MIT) y evolucionado con mejoras de catálogo, carrito por WhatsApp, singletons en Keystatic CMS, Tailwind CSS v4 y DaisyUI v5.
- El diseño original de la plantilla base de Astro estuvo inspirado en **[Bear Blog](https://github.com/HermanMartinus/bearblog/)** de [Herman Martinus](https://herman.bearblog.dev).
- 🤖 **Nota sobre el uso de IA:** Durante el desarrollo de esta plantilla se utilizó Inteligencia Artificial (**Gemini 3.1 Pro**, **Gemini 4 Argon** y **Gemini 4 Neon**) para la creación y revisión de componentes y código.
