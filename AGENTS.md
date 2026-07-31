# Instrucciones para agentes

Estas reglas se aplican a todo el repositorio. El objetivo es producir cambios
pequeños, verificables y coherentes con el sitio.

## Contexto esencial

- Producto: sitio informativo católico en español sobre la espiritualidad de
  san Luis María de Montfort.
- Stack: Next.js 16 App Router, React 19, TypeScript estricto, Tailwind CSS 4,
  Radix UI y pnpm.
- Salida: sitio completamente estático (`output: "export"`). No introduzcas
  dependencias de un servidor en tiempo de ejecución.
- Idioma visible y documentación: español. Identificadores técnicos: inglés
  cuando sea natural.
- No hay variables de entorno obligatorias ni backend actualmente.

Antes de cambiar código, lee `README.md` y la sección relevante de `docs/`.

## Cómo trabajar

1. Comprende el alcance y revisa el estado de Git. Conserva los cambios ajenos.
2. Localiza la ruta y los componentes afectados. Reutiliza primitivas de
   `src/components/ui/` y tokens de `src/app/globals.css`.
3. Haz el cambio mínimo que resuelva la petición. Evita refactorizaciones no
   relacionadas y dependencias nuevas sin una necesidad clara.
4. Valida con `pnpm check`. Ejecuta también `pnpm build` si cambias rutas,
   configuración, metadatos, imágenes, fuentes o renderizado.
5. Resume qué cambió, qué verificaste y cualquier riesgo o comprobación
   pendiente. Nunca afirmes que una prueba pasó si no se ejecutó.

## Convenciones de implementación

- Los componentes son Server Components por defecto. Añade `'use client'` solo
  si se necesitan estado, efectos, eventos o APIs del navegador.
- Usa el alias `@/` para importaciones desde `src/`.
- Usa `next/link` para navegación interna y `next/image` para imágenes.
- Mantén páginas en `src/app/<ruta>/page.tsx`; extrae componentes cuando sean
  reutilizables o cuando una página deje de ser fácil de leer.
- Usa `cn()` de `src/lib/utils.ts` para combinar clases condicionales.
- Respeta los tokens semánticos (`background`, `foreground`, `primary`,
  `accent`, `muted`, `border`) y evita duplicar colores literales.
- Conserva accesibilidad: HTML semántico, orden correcto de encabezados, texto
  alternativo útil, etiquetas de formulario, foco visible y uso con teclado.
- No uses valores aleatorios o dependientes del reloj durante renderizado; la
  salida debe ser determinista y compatible con hidratación/exportación.
- No edites archivos generados (`.next/`, `out/`, `next-env.d.ts`) ni el
  lockfile salvo que cambien dependencias.

## Contenido y seguridad

- Conserva tildes, signos de apertura y codificación UTF-8.
- No inventes citas, atribuciones doctrinales, fechas, datos legales ni datos
  de contacto. Señala al responsable cualquier contenido que requiera
  verificación.
- No incluyas secretos, credenciales, datos personales nuevos ni valores reales
  en ejemplos. Las variables públicas de Next.js también son visibles para el
  visitante.
- Cambios en privacidad, cookies o aviso legal requieren revisión humana.
- No añadas analítica, cookies no esenciales, formularios externos ni recursos
  remotos sin consentimiento explícito y revisión de privacidad.

## Verificación por tipo de cambio

- Documentación: enlaces, comandos y coherencia con el repositorio.
- UI: `pnpm check`, revisión responsive y navegación con teclado.
- Rutas/configuración: lo anterior más `pnpm build` y revisión de `out/`.
- Formularios: validación, estados de error/éxito, accesibilidad y tratamiento de
  datos.
- Dependencias: justificación, fuente oficial, revisión del lockfile y build.

No hay suite de tests automatizados todavía. Para lógica nueva no trivial,
propón o incorpora pruebas adecuadas en el mismo cambio.

## Límites de alcance

Pide confirmación antes de cambiar textos doctrinales o legales, identidad
visual, dominio/despliegue, tratamiento de datos o dependencias principales.
No publiques, despliegues, envíes formularios ni hagas commits por iniciativa
propia.

Si una instrucción de una subcarpeta contradice este archivo, prevalece la más
específica para los archivos de esa subcarpeta.
