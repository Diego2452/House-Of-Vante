# House of Vanté — sitio web

Sitio de **VANTÉ** (House of Vanté), hecho por **ProWeb Solutions**.
Next.js 16 + Tailwind CSS v4 + Motion (animaciones con scroll) + Three.js (monograma y letras en 3D).

## Arrancar

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

Para producción: `npm run build` y `npm start`.
Para una versión 100 % estática en `/out`: `STATIC_EXPORT=1 npm run build` (en Windows PowerShell: `$env:STATIC_EXPORT=1; npm run build`).

## Subir a Netlify

1. Subí el proyecto a un repositorio de GitHub.
2. En Netlify: **Add new site → Import an existing project** y elegí el repo.
3. Netlify detecta Next.js solo. Comando: `npm run build`. No hace falta configurar nada más.

Las vistas previas de rama (deploy previews) no gastan créditos; solo las publicaciones a producción.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Productos, fotos, colores, tallas y precios | `src/data/products.ts` |
| Usuario de Instagram, canal de cotización (Instagram o WhatsApp), prefijo de orden | `src/config/site.ts` |
| Paleta 10-5-5, tipografías, ancho universal `shell` | `src/app/globals.css` |
| Secciones del inicio (scroll animado) | `src/components/home/` |
| Monograma y letras VANTÉ en 3D | `src/components/fx/Brand3D.tsx` (contornos en `vanteShapes.ts`) |
| Textura de fondo (VANTÉ sobre olas, reflejo perlado, intensidad) | `src/components/fx/PearlTexture.tsx` + `public/images/texture/` |
| Equipo (sección "La casa") | `src/app/acerca/page.tsx` |
| Sello de calidad ProWeb | `src/components/ProWebCredit.tsx` (siglas `VNT`) |

### Agregar un producto

1. Copiá las fotos en `public/images/products/`.
2. En `src/data/products.ts`, duplicá un producto de la lista, cambiá el `slug` (único) y los datos.
3. Si `price` es `null`, el sitio muestra "Precio a cotizar". Con número (en colones) muestra el precio y el total.

## Cómo funciona la compra

No hay pasarela de pago ni base de datos (a propósito, por ahora):

1. La persona arma su carrito y guarda favoritos (se guardan en su navegador).
2. Para cotizar necesita una cuenta. El registro y el login son **simulados**: viven solo en ese navegador, la contraseña va con hash SHA-256, y **no hay recuperación por correo** (eso requiere un servidor). No es seguridad real; es una demo.
3. Al tocar **Cotizar**, se genera un número de orden (`VNT-AAMMDD-XXXX`), se copia el mensaje con el detalle y se abre el chat de Instagram de `@house.of.vante`. Instagram no permite dejar el texto ya escrito, así que la persona solo pega y envía.
4. Si el cliente prefiere WhatsApp, en `src/config/site.ts` se cambia `quoteChannel: "whatsapp"` y se pone el número: ahí el mensaje sí sale ya escrito.

Cuando se quieran cuentas reales, se reemplaza `src/lib/store.tsx` por un proveedor como Supabase sin tocar la interfaz.

## Pendientes con el cliente

- Fotos originales en alta resolución de las tres piezas cuadradas de Instagram (volcán, "Timeless by Design" y textura de algodón) y de la colección de mujer: las actuales vienen de WhatsApp y están comprimidas.
- Logo original en PNG transparente o SVG. Hoy se usa una extracción del archivo enviado, y el 3D sale de un trazado automático de ese mismo archivo (sin redibujar, cotejado superpuesto). Cuando llegue el SVG maestro, se reemplazan los puntos en `src/components/fx/vanteShapes.ts`.
- Nombre de la diseñadora para la sección del equipo.
- Precios, y confirmar gramaje del algodón (las imágenes dicen 280–320 g/m², el brand book 240–280).
- Origen de las telas (el brand book todavía no lo menciona).
- Todas las imágenes son conceptos digitales; el sitio lo indica como pide el brand book.
- La foto de dunas del fondo (`public/images/texture/sand-ripples.jpg`) viene de Freepik/Magnific: con licencia gratuita pide dar crédito al autor (o licencia Premium). Si no se quiere, se borra la primera capa de `PearlTexture.tsx` y la textura de texto sigue igual.
