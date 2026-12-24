# Portfolio de Jose Panza

Sitio personal de Jose Panza, Tech Lead de backend y pagos en Paraguay.

**Sitio:** https://josepanz.github.io/portfolio/

## Identidad

El motivo visual es el **ñandutí**, el encaje tradicional paraguayo cuyo nombre significa telaraña en guaraní. Cada proyecto tiene un tejido propio, generado por código en `src/nandutiPattern.js` y dibujado en un canvas que se teje al aparecer y cede bajo el puntero. La base es neutra: el azul lleva texto y acciones, el naranja señala lo activo, y el verde y el amarillo aparecen en hilos y tintes suaves.

## Funciones

- Español e inglés.
- Tema claro, oscuro o según el sistema.
- Animaciones que siguen la preferencia del dispositivo y se pueden activar o desactivar desde el encabezado.
- Carruseles con dedo, mouse, teclado, flechas o pestañas.
- Repositorios filtrables por lenguaje.
- Una guitarra que se puede tocar, con sonido generado en el navegador.
- CV en PDF generado desde el mismo contenido que el sitio.
- Diseño adaptable desde 320 px.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `src/content.js` | Todos los textos, la trayectoria, los proyectos, los paquetes y los repositorios |
| `src/JosePanzaPortfolio.jsx` | Secciones de la página |
| `src/index.css` | Colores, estilos y animaciones |
| `src/motion.js`, `src/MotionToggle.jsx` | Estado de las animaciones, desplazamiento y aparición al bajar |
| `src/Carousel.jsx` | Carrusel sobre scroll nativo |
| `src/Nanduti.jsx`, `src/nandutiPattern.js` | Encaje animado y su geometría |
| `src/Strings.jsx` | Guitarra interactiva |
| `src/ThemeSwitch.jsx` | Selector de tema |
| `scripts/build-cv.mjs` | Genera el CV en PDF |

### Si no se ven las animaciones

El dispositivo tiene activada la reducción de movimiento. En Windows es Configuración > Accesibilidad > Efectos visuales > Efectos de animación. No hace falta cambiarla: el botón de la onda, en el encabezado, las activa solo para este sitio.

Hecho con React y Vite, sin librerías de componentes ni de animación.

## Uso

```bash
npm ci
npm run dev          # http://localhost:5173/portfolio/
npm test -- --run    # pruebas
npm run cv           # regenera public/Jose_Panza_CV.pdf (requiere Chrome)
npm run deploy       # compila y publica en GitHub Pages
```

Después de editar la trayectoria o los proyectos en `src/content.js`, ejecutar `npm run cv` para que el PDF coincida con el sitio.

## Contacto

[LinkedIn](https://www.linkedin.com/in/jose-panza/) | [GitHub](https://github.com/josepanz) | josepanza1@gmail.com
