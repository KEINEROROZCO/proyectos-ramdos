# Arlecchino Premium Fan Site

Sitio web interactivo de Arlecchino inspirado en Genshin Impact.

## Estructura del proyecto

- `index.html` — página principal.
- `styles.css` — estilo global y responsive.
- `script.js` — interacción, navegación, galería, audio y partículas.
- `data/` — archivos de contenido estructurado para personaje, talentos, constelaciones, armas, artefactos, galería y citas.
- `assets/` — directorio preparado con SVGs y carpeta de audio.

## Cómo usar

1. Abre `index.html` en tu navegador.
2. Si deseas audio local, coloca un archivo `ambience.mp3` en `assets/audio/`.
3. Para agregar imágenes de galería o assets oficiales, reemplaza los SVGs del directorio `assets/` con archivos legítimos y actualiza `data/gallery.js`.

## Dependencias

Ninguna dependencia externa. El proyecto usa HTML5, CSS3 y JavaScript puro.

## Notas importantes

- El sitio no reproduce audio automáticamente.
- El contenido no oficial está marcado como interpretación o recomendación.
- `prefers-reduced-motion` desactiva animaciones adicionales.
- El sitio está preparado para ser responsive en desktop, tablet y móvil.

## Activos faltantes

- Audio local `assets/audio/ambience.mp3` (opcional).
- Imágenes reales para `assets/arlecchino/` y otros subdirectorios si desea sustituir los SVGs actuales.

## Verificación

- Navegación básica implementada.
- Menú móvil funcional.
- Galería y lightbox implementados.
- Tabs de talentos, combate, constelación, armas, artefactos y citas funcionales.
- Efectos visuales y partículas ligeras presentes.
