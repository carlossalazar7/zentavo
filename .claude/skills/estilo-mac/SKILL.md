---
name: estilo-mac
description: Guía de diseño estilo macOS para Zentavo. Usar al crear o modificar pantallas, componentes o estilos.
---

# Estilo macOS en Zentavo

Los valores base viven en `src/index.css` (bloque `@theme`). Cámbialos ahí, no en cada componente.

## Reglas
- Tipografía del sistema (`font-sans`). Sin fuentes nuevas.
- Fondo `zinc-50`, tarjetas blancas, borde fino y `shadow-xs`.
- Azul `accent` solo para lo seleccionado, el foco y la acción principal.
- Verde, ámbar y rojo solo para estados financieros.
- Radios: botones `rounded-lg`, controles `rounded-xl`, tarjetas `rounded-2xl`.
- Pestañas como control segmentado: pista gris y opción activa blanca.
- Translucidez solo en la barra superior y en el fondo de ventanas emergentes.
- Etiquetas en tipo oración, sin mayúsculas sostenidas.
- Animaciones solo como respuesta a una acción del usuario.

## Antes de terminar
- Revisar en un teléfono (380 px) y en escritorio.
- Comprobar contraste y foco con teclado.
- Ejecutar `npm run lint` y `npm run build`.
