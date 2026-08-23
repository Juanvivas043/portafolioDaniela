# Tubería de medios

Todo el material del sitio (fotos, vídeos, iconos) pasa por aquí antes de
llegar al navegador. El objetivo es que en `public/` solo vivan archivos ya
optimizados en formatos modernos: **WebP** para imagen y **WebM** para vídeo.

## Flujo de trabajo

```
assets/raw/           ← aquí dejas los originales pesados (fuera de Git)
      │
      │  npm run media:optimize
      ▼
public/images/        ← WebP optimizado, listo para servir
public/videos/        ← WebM optimizado
      │
      │  npm run media:manifest
      ▼
src/content/generated/blur.ts   ← miniaturas borrosas para la carga progresiva
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run media` | Los tres pasos en orden. **Es el que quieres normalmente.** |
| `npm run media:generate` | Regenera los marcadores de posición y los iconos de marca. |
| `npm run media:optimize` | Convierte y comprime lo que haya en `assets/raw/`. |
| `npm run media:manifest` | Reconstruye el manifiesto de desenfoque leyendo `public/images/`. |

## Cómo añadir material real

1. Copia los originales a `assets/raw/`, respetando la estructura de carpetas
   que quieras ver en `public/`:

   ```
   assets/raw/portrait-principal.jpg
   assets/raw/proyectos/lanzamiento-lumina-cover.jpg
   assets/raw/reel-2026.mov
   ```

2. Ejecuta `npm run media`.

3. Si el nombre del archivo coincide con uno de los marcadores de posición
   actuales, el sitio lo toma sin tocar una línea de código. Si es nuevo,
   declara la imagen en el archivo de contenido correspondiente
   (`src/content/projects.ts`, `about.ts`, …) con el ayudante `image()`:

   ```ts
   import { image } from '@/lib/images'

   cover: image('/images/proyectos/mi-pieza-cover.webp', 'Descripción real', 1400, 1050)
   ```

   Las dimensiones deben ser las reales del archivo generado: son las que Next
   usa para reservar el hueco y evitar saltos de maquetación.

> **Importante:** `assets/raw/` está en `.gitignore`. Los originales no se
> versionan; solo el resultado optimizado.

## Qué hace cada script

### `generate-placeholders.mjs`
Compone cada marcador de posición como un SVG (degradado de la paleta, trama de
grano, una figura geométrica y la etiqueta del proyecto) y lo rasteriza con
sharp. Es **determinista**: la semilla sale del nombre del archivo, así que dos
ejecuciones dan el mismo resultado y el repositorio no acumula diffs falsos.

Genera también `public/favicon.svg`, `src/app/icon.svg` y `src/app/apple-icon.png`.

Una vez tengas fotografía real, este script deja de hacer falta.

### `optimize-media.mjs`
- **Imágenes** (`jpg`, `jpeg`, `png`, `tif`, `avif`, `webp`) → WebP calidad 82,
  reescaladas a un ancho máximo de 2000 px. Nunca amplía una imagen pequeña.
  Conserva la orientación EXIF y descarta el resto de metadatos.
- **Vídeos** (`mp4`, `mov`, `avi`, `mkv`, `webm`) → WebM (VP9 + Opus), CRF 32.
- Salta un archivo si el destino ya existe y es más reciente que el origen.
- Imprime al final cuánto peso se ahorró.

### `build-blur-manifest.mjs`
Reduce cada imagen de `public/images/` a 16 px de ancho, la codifica en base64 y
escribe el mapa en `src/content/generated/blur.ts`. Ese dato viaja dentro del
HTML, así que el navegador pinta un desenfoque del color correcto antes de
haber descargado un solo byte de la imagen real.

**Ejecútalo siempre que añadas o cambies una imagen en `public/images/`.**
El archivo está generado: no lo edites a mano.

## Vídeo: hace falta ffmpeg

La conversión a WebM usa `ffmpeg`, que **no viene instalado**. Sin él, el script
avisa y salta los vídeos en lugar de fallar, así que puedes trabajar solo con
imágenes sin problema.

Para instalarlo en Windows:

```powershell
winget install Gyan.FFmpeg
```

Cierra y vuelve a abrir la terminal para que entre en el `PATH`. Comprueba con
`ffmpeg -version`.
