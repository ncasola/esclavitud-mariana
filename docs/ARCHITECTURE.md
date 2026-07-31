# Arquitectura

## Resumen

La aplicación usa Next.js con App Router. Cada directorio bajo `src/app/`
representa una ruta y el layout raíz proporciona metadatos, fuentes y el aviso
de cookies. La compilación produce HTML, CSS y JavaScript estáticos en `out/`;
no existe una capa de API ni una base de datos.

## Capas

```text
src/app/*/page.tsx
        │ compone
        ▼
src/components/*.tsx
        │ reutiliza
        ▼
src/components/ui/*.tsx ─── src/lib/utils.ts
        │
        ▼
src/app/globals.css + public/*
```

- `src/app/`: rutas, layout, metadatos y CSS global.
- `src/components/`: secciones de negocio compartidas, navegación y pie.
- `src/components/ui/`: primitivas visuales sin conocimiento del contenido.
- `src/hooks/`: comportamiento reutilizable en cliente.
- `src/lib/`: funciones puras y utilidades.
- `public/`: imágenes accesibles desde la raíz del sitio.

## Renderizado

Los componentes son de servidor salvo los marcados con `'use client'`. Los
componentes interactivos actuales, como la navegación móvil, el consentimiento
de cookies y los formularios/modales, constituyen la frontera de cliente.

La configuración `output: "export"` impone estas restricciones:

- todas las rutas deben poder resolverse durante la compilación;
- no hay cookies o cabeceras de servidor en tiempo de ejecución;
- no se pueden añadir Route Handlers dinámicos dependientes de servidor;
- las imágenes usan `unoptimized: true`;
- cualquier integración de formularios necesita un servicio externo explícito.

## Diseño

Tailwind CSS 4 se carga desde `src/app/globals.css`. Las variables CSS de
colores, radios, tipografías y sombras son la fuente de verdad del tema. Los
componentes deben consumir nombres semánticos en lugar de replicar valores.

`src/components/ui/` sigue el patrón de primitivas tipo shadcn/Radix. Las
variantes se expresan con `class-variance-authority` y las clases se combinan
mediante `cn()`.

## Decisiones y evolución

Cuando un cambio altere una restricción o una frontera descrita aquí, actualiza
este documento en el mismo pull request. Para decisiones importantes, añade un
archivo breve en `docs/decisions/YYYY-MM-DD-titulo.md` con contexto, decisión,
alternativas y consecuencias.
