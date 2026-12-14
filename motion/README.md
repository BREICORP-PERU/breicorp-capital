# Videos de BREICORP CAPITAL

Las composiciones históricas usan las fotos del sitio, el logotipo y la fuente Geist. Se conservan aquí para edición. La web publicada usa fotografías estáticas.

| Clip | Composición | Salida |
| --- | --- | --- |
| Portada | `portada/Portada.jsx` · Motion Architect y Remotion | `portada.mp4` · 7 s |
| Tingo María | `tingo-maria/index.html` · HyperFrames | `tingo-maria.mp4` · 8 s |

El formato de entrega es MP4 H.264, 960 × 720 a 30 fps, sin audio y con el índice al inicio del archivo para reproducirlo mientras se descarga. Cada salida tiene un límite de 900.000 bytes.

## Render local

Desde la raíz del repositorio, con Node.js, FFmpeg, HyperFrames CLI y el estudio de Motion Architect configurados:

```powershell
node motion/portada/render.mjs
node motion/tingo-maria/render.mjs
```

El render de portada busca el estudio en `$MOTION_ARCHITECT_HOME/studio` o en `~/motion-architect/studio`. También admite la ruta al estudio como argumento. En Windows, el render de Tingo María busca la instalación global de HyperFrames en `%APPDATA%/npm`. Admite la ruta a `hyperframes.mjs` como argumento y la variable `HYPERFRAMES_BROWSER_PATH` para seleccionar el navegador. Reutiliza GSAP de las dependencias del sitio.

Los scripts preparan las imágenes y la fuente en carpetas temporales.
