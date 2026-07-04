# TiTö lounge bar — web

Esta carpeta contiene toda la web de TiTö lounge bar. Es una web **estática**: no necesita instalación, ni base de datos, ni servidor especial. Se puede abrir directamente y se puede subir a Hostinger arrastrando la carpeta.

## 1. Ver la web en tu ordenador

Haz doble clic en el archivo **`index.html`**. Se abrirá en tu navegador (Chrome, Edge, Safari...) y verás la web funcionando tal cual, sin necesidad de internet ni de nada más instalado.

## 2. Subir la web a Hostinger

1. Entra en el panel de Hostinger → **Administrador de archivos** (File Manager).
2. Ve a la carpeta `public_html` de tu dominio (o la subcarpeta si usas un subdominio).
3. Si ya hay archivos antiguos de una web anterior, haz una copia de seguridad o bórralos.
4. Arrastra **todo el contenido** de esta carpeta (no la carpeta en sí, sino lo que hay dentro: `index.html`, `styles.css`, `main.js`, las carpetas `lib`, `assets`, y el archivo `.htaccess`) dentro de `public_html`.
5. Espera a que termine de subir y visita tu dominio. Ya está.

**Importante:** el archivo `.htaccess` empieza por un punto, así que puede que tu explorador de archivos no lo muestre por defecto. Actívalo desde las opciones de "mostrar archivos ocultos" para asegurarte de que también lo subes — ayuda a que la web cargue más rápido y fuerza que se vea con `https://`.

## 3. Cómo editar los textos, cócteles y horarios (sin tocar código)

Casi todo lo que cambia con frecuencia está en un único archivo:

```
lib/manifest.js
```

Ábrelo con el **Bloc de notas** (clic derecho → Abrir con → Bloc de notas, o Notepad++/TextEdit si prefieres). Verás bloques de texto entre comillas, como:

```js
slogan: "Nos encanta la gente con buena vibra.",
```

Para cambiar el eslogan, cambia solo el texto que está **entre comillas**, sin tocar las comillas, las comas ni los dos puntos. Guarda el archivo (Ctrl+S) y ya está.

Dentro de `manifest.js` encontrarás estos bloques:

- **`brand`**: nombre, eslogan, dirección, teléfono, horario, aforo, Instagram, número de WhatsApp.
- **`cocktails`**: los 10 cócteles de la carta (nombre, tipo de copa, ingredientes, descripción, color del líquido).
- **`sessions`**: la programación musical de viernes a domingo (género, nota, color).
- **`gallery`**: la lista de fotos que se mueven en la sección de Galería.

Para los **cócteles**, cada uno tiene esta forma:

```js
{
  id: "penumbra",
  name: "Penumbra",
  series: "Casa",
  ...
  ingredients: ["Mezcal ahumado", "Vermut oscuro", "Toque de café"],
  description: "Ahumado, amargo y largo...",
  ...
}
```

Puedes cambiar `name`, `subtitle`, `ingredients` y `description` con total libertad. **No borres las comas ni las llaves `{ }`** — si el archivo se rompe, la web puede dejar de funcionar. Si tienes dudas, haz una copia del archivo antes de tocarlo (para poder deshacer el cambio).

## 4. Cómo cambiar las fotos

Las fotos están en la carpeta:

```
assets/img/
```

Para sustituir una foto:

1. Prepara tu foto nueva (mejor en formato `.webp` o `.jpg`, no muy pesada — menos de 1 MB si es posible).
2. Ponle **exactamente el mismo nombre** que la foto que vas a sustituir (por ejemplo, si sustituyes `hero-bg.webp`, tu foto nueva también debe llamarse `hero-bg.webp`, o `hero-bg.jpg` si cambias además la extensión).
3. Si cambias la extensión (de `.webp` a `.jpg`, por ejemplo), tendrás que abrir `index.html` con el Bloc de notas, buscar (Ctrl+B o Ctrl+F) ese nombre de archivo y actualizar la extensión ahí también.
4. Arrastra el archivo a `assets/img/` sustituyendo al anterior.

Las fotos actuales son fotos de stock (libres de derechos) mientras no subís vuestras propias fotos del local. Los créditos están en `assets/credits.json` y también enlazados al final de la web ("Créditos de imágenes").

## 5. Cómo cambiar el número de teléfono / WhatsApp

El número aparece en dos sitios:

1. **`lib/manifest.js`**, en el bloque `brand` → `whatsappNumber` y `phoneHref`. Cambia el número (sin espacios, con el prefijo del país, por ejemplo `34600111222` para un móvil español).
2. **`index.html`**: busca (Ctrl+F en el Bloc de notas) el número actual `965749506` o `34965749506` y sustitúyelo donde aparezca (aparece en el botón de WhatsApp de "Eventos privados", en el formulario de reserva, en el pie de página y en el teléfono de contacto).

La web ya está preparada para que, si solo cambias `manifest.js`, los botones de WhatsApp se actualicen automáticamente en cuanto se carga la página (siempre que el navegador tenga JavaScript activado, que es el caso salvo configuraciones muy especiales). Aun así, es más seguro cambiarlo también en `index.html` para que quede bien en cualquier caso.

## 6. Si haces un cambio y no se ve reflejado en la web

Los navegadores guardan una copia de la web en su memoria (caché) para que cargue más rápido, y a veces no se enteran de que ha cambiado algo. Si subes un cambio y no lo ves:

1. Haz **Ctrl+F5** (o Cmd+Shift+R en Mac) en el navegador para forzar una recarga completa.
2. Si sigue sin verse, abre `index.html` con el Bloc de notas y busca el texto `?v=20260704` (aparece varias veces, en las líneas de `<link>` y `<script>`). Cambia esa fecha por la fecha de hoy en formato `AAAAMMDD` (por ejemplo, `?v=20260710`) en **todas** las apariciones. Eso obliga a los navegadores a descargar la versión nueva de los archivos.

## 7. Estructura de la carpeta

```
index.html          → la página en sí (todo el contenido)
styles.css           → todos los estilos visuales
main.js               → las animaciones e interacciones
lib/
  manifest.js         → datos editables (ver punto 3)
  gsap.min.js          → librería de animación (no tocar)
  ScrollTrigger.min.js  → librería de animación (no tocar)
assets/
  img/                → fotos del sitio (ver punto 4)
  svg/                 → los dibujos de las copas de cóctel
  credits.json          → créditos de las fotos de stock
.htaccess            → configuración del servidor (no tocar)
README.md             → este documento
```

## 8. Si algo se rompe

Si tras editar `manifest.js` la web deja de cargar o se ve en blanco, lo más probable es que falte una coma, unas comillas o una llave `{ }` en el archivo. Deshaz el último cambio (o restaura una copia de seguridad del archivo) y guarda de nuevo. El resto de la web (textos del `index.html`) seguirá funcionando igual, ya que el diseño está hecho para que un fallo en un archivo no tumbe toda la página.

Para cualquier cambio más profundo (nueva sección, cambio de colores, etc.), lo mejor es contactar con quien os hizo la web.
