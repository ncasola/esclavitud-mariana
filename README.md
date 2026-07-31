# Esclavitud Mariana

Sitio web informativo en español sobre la perfecta devoción a la Santísima
Virgen María según san Luis María Grignion de Montfort.

La aplicación está construida con Next.js 16, React 19, TypeScript y Tailwind
CSS 4. Se genera como un sitio estático mediante `output: "export"`.

## Requisitos

- Node.js 20.9 o superior
- pnpm 10 o superior

## Puesta en marcha

```bash
pnpm install
pnpm dev
```

Abre <http://localhost:3000>.

No hay variables de entorno obligatorias actualmente. Si se incorpora alguna,
debe documentarse aquí y añadirse un `.env.example` sin secretos.

## Comandos

| Comando             | Propósito                                    |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Servidor local con recarga en caliente       |
| `pnpm build`        | Compila y exporta el sitio estático a `out/` |
| `pnpm start`        | Sirve una compilación de Next.js             |
| `pnpm lint`         | Ejecuta ESLint sin modificar archivos        |
| `pnpm lint:fix`     | Corrige problemas seguros de ESLint          |
| `pnpm typecheck`    | Comprueba los tipos de TypeScript            |
| `pnpm format`       | Formatea el repositorio con Prettier         |
| `pnpm format:check` | Comprueba el formato                         |
| `pnpm check`        | Ejecuta lint, tipos y formato                |

Antes de entregar un cambio, ejecuta `pnpm check` y, si afecta al renderizado o
a la exportación, `pnpm build`.

## Estructura

```text
public/                 Imágenes y recursos estáticos
src/app/                Rutas, layout global y estilos
src/components/         Componentes compartidos del sitio
src/components/ui/      Primitivas reutilizables de interfaz
src/hooks/              Hooks de React
src/lib/                Utilidades sin estado
docs/                   Documentación técnica y editorial
AGENTS.md               Reglas operativas para asistentes de IA
```

Las rutas públicas actuales son `/`, `/que-es`, `/consagracion`, `/grupos`,
`/libros`, `/contacto`, `/privacidad`, `/cookies` y `/aviso-legal`.

## Documentación

- [Arquitectura](docs/ARCHITECTURE.md)
- [Guía de contribución](CONTRIBUTING.md)
- [Flujo de trabajo con IA](docs/AI_WORKFLOW.md)
- [Guía de contenido](docs/CONTENT_GUIDE.md)

## Trabajo con asistentes de IA

Los asistentes deben leer primero [AGENTS.md](AGENTS.md). Ese archivo contiene
los límites del proyecto, las convenciones y la definición de terminado. La
documentación de `docs/` es la fuente de contexto estable; las decisiones nuevas
que cambien la arquitectura deben quedar registradas allí junto al código.

## Despliegue

`pnpm build` genera un sitio estático en `out/`. El proveedor de alojamiento
debe publicar esa carpeta. Las imágenes de Next.js están configuradas sin
optimización en servidor para mantener la compatibilidad con la exportación
estática.
