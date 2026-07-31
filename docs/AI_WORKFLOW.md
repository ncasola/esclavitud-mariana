# Flujo de trabajo con IA

Este documento explica cómo colaborar con asistentes sin perder trazabilidad ni
control editorial. Las reglas ejecutables del repositorio están en `AGENTS.md`.

## Preparar una petición

Una buena tarea incluye:

- objetivo observable;
- páginas o componentes incluidos;
- contenido aprobado o fuente de verdad;
- restricciones visuales, legales o doctrinales;
- criterios de aceptación;
- permiso explícito si implica dependencias, servicios externos o despliegue.

Ejemplo:

> Añade una sección de preguntas frecuentes a `/consagracion`, usando el diseño
> de tarjetas existente. Conserva el contenido adjunto literalmente, hazla
> accesible y valida con `pnpm check` y `pnpm build`.

## Ciclo recomendado

1. **Contexto:** el agente lee `AGENTS.md`, `README.md`, la documentación
   relevante y los archivos afectados.
2. **Propuesta:** identifica el cambio mínimo y señala supuestos que puedan
   afectar al contenido o a la arquitectura.
3. **Implementación:** preserva cambios existentes y limita el diff al objetivo.
4. **Verificación:** ejecuta los comandos indicados en `AGENTS.md` y realiza
   comprobaciones manuales proporcionales al riesgo.
5. **Entrega:** enumera archivos cambiados, resultado de las validaciones y
   cualquier tarea pendiente.
6. **Revisión humana:** una persona aprueba contenido doctrinal/legal, privacidad
   y cambios visuales relevantes antes de publicar.

## Qué no delegar sin revisión

- afirmaciones doctrinales, citas y atribuciones;
- textos de privacidad, cookies y aviso legal;
- recopilación o envío de datos personales;
- credenciales, configuración de dominio y despliegues;
- actualización automática de dependencias críticas;
- decisiones de identidad visual o tono editorial.

## Evidencia esperada

El asistente debe distinguir entre:

- validación ejecutada y aprobada;
- validación ejecutada con fallos preexistentes;
- validación no ejecutada y motivo;
- revisión manual recomendada.

Las capturas ayudan en cambios visuales, pero no sustituyen accesibilidad,
comprobación de tipos ni exportación estática.

## Mantener el contexto

No conviertas `AGENTS.md` en una enciclopedia. Guarda allí las reglas operativas
estables y mueve explicaciones amplias a `docs/`. Si una corrección se repite,
convierte el aprendizaje en una regla, prueba o comprobación automatizada.
