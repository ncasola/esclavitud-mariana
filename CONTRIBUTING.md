# Contribuir

## Preparación

Haz un fork o crea una rama corta desde la rama principal:

```bash
pnpm install
pnpm dev
```

Mantén cada cambio centrado en un único objetivo. No mezcles cambios de
contenido, diseño y mantenimiento salvo que dependan entre sí.

## Convenciones

- Usa TypeScript estricto y componentes funcionales.
- Mantén los Server Components como opción predeterminada.
- Reutiliza los componentes y tokens visuales existentes.
- Escribe contenido visible y documentación en español correcto y UTF-8.
- Usa mensajes de commit imperativos y concretos, por ejemplo
  `docs: documentar el flujo de publicación`.

Consulta [la arquitectura](docs/ARCHITECTURE.md), [la guía editorial](docs/CONTENT_GUIDE.md)
y [las reglas para agentes](AGENTS.md) antes de realizar cambios amplios.

## Comprobación

```bash
pnpm check
pnpm build
```

`pnpm build` es necesario para cambios que puedan afectar la exportación
estática. Revisa además manualmente:

- vista móvil y escritorio;
- navegación con teclado y foco;
- enlaces internos;
- textos alternativos;
- ausencia de errores en la consola;
- ortografía y fidelidad del contenido.

## Pull requests

La descripción debe indicar:

- problema y solución;
- rutas o pantallas afectadas;
- validaciones ejecutadas;
- capturas antes/después para cambios visuales;
- riesgos, decisiones pendientes o revisión editorial requerida.

No incluyas artefactos generados, secretos ni cambios no relacionados.
