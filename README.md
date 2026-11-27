# ETHÉREA — GitHub Pages

Sitio estático listo para publicar. **`index.html` está en la raíz**, al mismo nivel que `assets/`, `styles.css`, `fonts.css` y `app.js`. No necesita instalación, compilación, claves ni servicios de pago.

## Publicar

1. Crea o abre tu repositorio en GitHub.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio. Debes ver `index.html` directamente al abrir el repositorio; no subas una carpeta contenedora adicional ni el ZIP sin descomprimir. Incluye el archivo oculto `.nojekyll`.
3. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama donde subiste los archivos (normalmente `main`) y **`/ (root)`**. Pulsa **Save**.
5. GitHub mostrará la dirección del sitio cuando termine la publicación.

Fuente: [Configurar la publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Las rutas de imágenes, estilos, fuentes y scripts son relativas. Funcionan tanto en un dominio propio como en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`. La página también se puede abrir con doble clic en `index.html`.

## Vista previa local

Desde esta carpeta, con Python instalado:

```sh
python -m http.server 4173
```

Abre `http://localhost:4173/`. Para comprobar archivos y anclas:

```sh
python tools/verificar.py
python tools/verificar.py --base-url http://localhost:4173/
```

## URL final y vista previa social

La web funciona desde el primer momento. Se retiraron los metadatos que apuntaban a la dirección anterior de ChatGPT Sites. Cuando sepas tu URL definitiva, ejecuta opcionalmente:

```sh
python tools/configurar_url.py https://TU-USUARIO.github.io/TU-REPOSITORIO/
```

Sustituye el ejemplo por tu dirección real. El comando actualiza `canonical`, `og:url`, las imágenes sociales con URL absoluta y crea `sitemap.xml`. Sube de nuevo los archivos modificados. Esto mejora la identificación de la página y permite a las redes sociales localizar la imagen sin depender de JavaScript. Sin este paso, algunos servicios pueden omitir la imagen social relativa. No añadas `CNAME` salvo que configures un dominio propio en GitHub.

## Mejoras incluidas

- Textos principales de 16 px equivalentes, etiquetas legibles y metadatos secundarios de al menos 12 px, conservando la identidad de marca.
- Menú táctil de 48 px, cierre con Escape y foco accesible al navegar. Si JavaScript no carga, los enlaces de navegación permanecen visibles.
- Composición móvil más cómoda, tarjetas de opiniones en una columna y dos columnas en tablet.
- Cinco opiniones y retratos claramente identificados como ficticios; sin nombres ni puntuaciones inventadas.
- Animaciones de entrada al desplazarse, acordeón interrumpible y respeto por movimiento reducido. Contenido disponible sin JavaScript.
- Fuentes locales, precarga de las fuentes principales, imágenes WebP adaptables, carga diferida y dimensiones reservadas.
- Recursos antiguos de ediciones anteriores excluidos: el contenido estático baja de unos 3,77 MB a 1,12 MB, antes de compresión HTTP. Esta reducción corresponde a los archivos distribuidos, no a una medición de velocidad.
- WhatsApp al +1 (809) 901-8776 con mensajes preparados, Instagram, favicon legible, impresión más limpia y rutas compatibles con repositorios de Pages.

## Editar

| Archivo | Contenido |
| --- | --- |
| `index.html` | Textos, colección, opiniones y enlaces |
| `styles.css` | Colores, tipografía, diseño adaptable y animaciones |
| `fonts.css` | Fuentes alojadas localmente |
| `app.js` | Menú, acordeón y entradas animadas |
| `assets/` | Fotografías, perfiles, favicon y fuentes |

La información comercial procede del proyecto original y no se ha vuelto a verificar: confirma disponibilidad, punto de venta y condiciones antes de publicar cambios. Las opiniones son demostraciones ficticias y deben conservar esa identificación hasta sustituirlas por reseñas reales autorizadas. Las fotos de producto proceden de los materiales de ETHÉREA y los perfiles fueron generados con ImageGen. Las fuentes incluyen sus licencias en `assets/fonts/`.

La versión de ChatGPT Sites y su historial quedan en la carpeta original del proyecto. Esta entrega es independiente y está preparada para que la subas a GitHub; no se ha creado un repositorio ni activado una publicación en tu cuenta.

## Comprobaciones de esta entrega

Revisado el 26 de noviembre de 2026 en el navegador integrado a 320, 390, 768 y 1440 px: sin desbordamiento horizontal. Se comprobó el menú móvil, el foco al seleccionar Opiniones, el acordeón y la ausencia de errores de consola. Una copia sin el script confirmó que los enlaces de navegación y el contenido permanecen disponibles en móvil. Los 22 recursos enlazados y las 6 anclas pasaron la comprobación local, sirviendo la web bajo una subcarpeta para simular un repositorio de Pages. El configurador de URL pasó pruebas de cambio de dominio, subcarpeta, ejecución repetida y rechazo de URL inválida. Son comprobaciones locales; la publicación real se verifica cuando actives Pages en tu repositorio.


## Iconos de marca actualizados
El 27 de noviembre de 2026 se sustituyeron las seis decoraciones pequeñas por imágenes SVG de archivo en assets/icons/: destello, perfume, sin alcohol y ubicación. Son gráficos de trazo vino con dimensiones de 24 px; no dependen de ninguna fuente emoji. El fondo del cierre conserva su SVG tenue. El CSS oculta además cualquier carácter decorativo antiguo si se combina con una página HTML en caché. La versión de la hoja de estilos es 20261127-brand-icons-2. Se comprobaron los seis recursos cargados, 390 px sin desbordamiento y consola sin errores en la vista previa.
