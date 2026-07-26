# Portfolio de Tomas Müller

Sitio estático (HTML + CSS + JS puro, sin frameworks ni instalación).

## Archivos

- `index.html` — todo el contenido (texto, secciones, links). Para cambiar cualquier dato (experiencia, proyectos, habilidades) se edita directamente ahí, buscando el texto correspondiente.
- `style.css` — colores, tipografía y layout.
- `script.js` — animación de las barras de habilidades.
- `assets/foto.jpg` — foto de perfil.

## Ver el sitio en tu computadora

Abrí `index.html` con doble click. Si las barras de habilidades no se ven animadas, es normal — algunos navegadores restringen JS al abrir archivos locales directamente; una vez publicado en internet funciona sin problemas.

## Publicarlo (gratis, sin terminal)

1. Entrá a [vercel.com](https://vercel.com) y creá una cuenta (podés usar tu cuenta de GitHub para entrar directo).
2. Click en "Add New" → "Project".
3. Elegí "Deploy" arrastrando esta carpeta (`portfolio-tomas`) directamente a la página, o conectá tu repo de GitHub si ya subiste el código ahí.
4. Vercel te da una URL tipo `tomas-portfolio.vercel.app` en menos de un minuto.

## Actualizarlo más adelante

- **Si lo subiste arrastrando la carpeta:** hacés los cambios en los archivos locales y volvés a arrastrar la carpeta a Vercel (te va a preguntar si querés reemplazar el proyecto — decís que sí).
- **Si lo conectaste a GitHub:** cada vez que subís (`push`) un cambio a tu repo, Vercel actualiza el sitio publicado automáticamente, sin que tengas que hacer nada más.

No hay nada que "se rompa" con el tiempo: es un sitio estático, no depende de librerías externas ni de un backend.
