# Migración de DataVantex

Dominio definitivo: **https://www.datavantex-agencia.com/**. El ZIP está configurado para GitHub Pages y Cloudflare, que aparecen en las respuestas públicas del sitio vigente.

## 1. Reemplazar los archivos en VS Code

1. Hacé un commit de respaldo o guardá el SHA del último deploy correcto.
2. Abrí el repositorio actual y verificá en **Settings → Pages** qué rama y carpeta publica. Descomprimí el ZIP y copiá su contenido dentro de esa carpeta. `index.html` debe quedar en la raíz publicada, junto con `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml` y `404.html`.
3. Conservá el repositorio, la configuración de Pages, el workflow y los archivos de verificación del dominio que ya tengas. Conservá también la carpeta `public/` anterior si tus imágenes o archivos se compartieron con esas URLs. Sobrescribí los ocho HTML viejos con los puentes incluidos y preservá `CNAME` con el dominio `www.datavantex-agencia.com`. Si Pages publica con un workflow de GitHub Actions, el dominio se conserva en **Settings → Pages** y el archivo CNAME es informativo.
4. Revisá localmente con `python -m http.server 8080`, desde la carpeta publicada. Abrí http://localhost:8080/. Subí el commit a la rama que ya publica el dominio. Conservá el registro DNS y el dominio personalizado actuales.

## 2. Activar los 301 en Cloudflare

**Las páginas puente funcionan al subir el ZIP. Para que la respuesta HTTP sea 301, importá y activá el CSV en Cloudflare.** Los archivos HTML de compatibilidad responden 200 en GitHub Pages antes de redirigir al navegador. No reemplazan los 301 del servidor.

1. En Cloudflare, abrí **Bulk Redirects** a nivel de cuenta. Creá una lista e importá `cloudflare-301.csv`, que viene sin fila de encabezado.
2. Creá o actualizá una regla de **Bulk Redirects** que use esa lista, y activala una vez que el deploy nuevo esté disponible. Validá que los 16 registros se hayan importado con estado 301 y conservación de query string. El registro `www` debe seguir con proxy de Cloudflare activo.
3. El dominio sin `www` ya redirigía al dominio principal. Comprobá que esa regla siga activa y que conserve ruta y parámetros. Confirmá también la redirección de HTTP a HTTPS y que no haya reglas cruzadas.
4. Conservá activos los 301 durante al menos un año. Si una campaña usa una ruta vieja, actualizá su URL final al destino equivalente y conservá los parámetros de medición.

| Ruta anterior | Destino |
|---|---|
| `/landing.html` | `/`. El fragmento `#proyectos` sigue apuntando a los proyectos destacados. El portfolio completo está en `/trabajos.html`. |
| `/desarrollo-web.html` | `/#servicios` |
| `/sistemas-comerciales.html` | `/#sistemas-comerciales` |
| `/automatizacion-ia.html` | `/#automatizacion-ia` |
| `/datos-dashboards.html` | `/#datos-dashboards` |
| `/paid-media.html` | `/#publicidad-digital` |
| `/about.html` | `/`, con anclas compatibles para el equipo y la forma de trabajo. |
| `/soluciones-integrales.html` | `/`, con anclas compatibles para servicios, proyectos y consultas. |
| `/index.html` | `/` |
| `/trabajos` y `/contact` | `/trabajos.html` y `/contact.html` |
| Variantes antiguas de `/tienda` y `/tienda.html` | `/#tienda-online` mediante Cloudflare. |
| `/contact.html` | Conserva su URL y el fragmento `#formulario`. |

## 3. Verificar el deploy

- Confirmá que `/`, `/trabajos.html`, `/contact.html`, `/robots.txt` y `/sitemap.xml` devuelvan 200. Una ruta inventada debe devolver 404 con la página personalizada.
- Probá una URL vieja con parámetros, por ejemplo `curl -I "https://www.datavantex-agencia.com/paid-media.html?utm_source=prueba"`. Debe devolver un 301 al destino de publicidad, conservando `utm_source`.
- Probá desde el navegador `https://www.datavantex-agencia.com/landing.html#proyectos` y `https://www.datavantex-agencia.com/contact.html#formulario`.
- En Search Console, enviá `https://www.datavantex-agencia.com/sitemap.xml` e inspeccioná las tres páginas. El dominio se mantiene. Revisá indexación y errores de rastreo tras el cambio. Si aparece una URL antigua con tráfico que no quedó inventariada, agregá un 301 hacia su equivalente.
- Verificá en Tag Assistant que GA4 y Google Ads registren una sola vez lo esperado. Se conservan los IDs públicos del sitio actual. `whatsapp_click` mide la apertura del chat, no el envío. Abrí el formulario en un teléfono y comprobá el borrador de WhatsApp.

Si hubiera que revertir: desactivá la regla nueva de Cloudflare y volvé a desplegar el último commit correcto.
