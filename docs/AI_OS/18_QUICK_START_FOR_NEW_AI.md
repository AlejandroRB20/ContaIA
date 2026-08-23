# AI OS — Inicio rápido para una IA nueva

| Campo             | Valor                                                                |
| ----------------- | -------------------------------------------------------------------- |
| Versión           | 0.1                                                                  |
| Estado            | Borrador — rutas de lectura por rol                                  |
| Fecha de creación | 2026-07-31                                                           |
| Propósito         | Llevar a una IA nueva a la fuente correcta en menos de cinco minutos |

> Este documento no sustituye [`00_AI_START_HERE.md`](00_AI_START_HERE.md): ese es el punto de entrada obligatorio. Aquí solo se elige una ruta de lectura según el rol.

## Núcleo obligatorio para toda IA

1. [00_AI_START_HERE.md](00_AI_START_HERE.md)
2. [AI_MEMORY.md](AI_MEMORY.md)
3. [AI_RULES.md](AI_RULES.md)
4. [AI_CONTEXT.md](../../AI_CONTEXT.md) — estado vivo y siguiente paso.
5. [README.md](README.md) — navegación y autoridad documental.

## Ruta por tipo de tarea

| Rol o tarea             | Después del núcleo, leer                                                                                                                                                                                                                                    | Límite de salida                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Planeación / Work Order | [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md), [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md), [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md), [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md). | Propuesta/Work Order; no implementar ni ratificar.                     |
| Arquitectura / datos    | [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md), [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md), decisiones y Addendum aplicables.                                                               | Diseño y criterios verificables; no decidir reglas abiertas.           |
| Implementación backend  | Checklist de EWO activa, Addendum, [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md), contrato API/datos y [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md).                                                                                         | Solo alcance autorizado; terminar `READY_FOR_AUDIT` o `BLOCKED`.       |
| Frontend / UX           | PRD, UX aplicable, [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) y contratos API existentes.                                                                                                     | No crear endpoints ni reglas de negocio.                               |
| Auditoría               | Work Order, checklist, criterios de aceptación, Addendum, código/pruebas reales, [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) y [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md).                       | `READ ONLY`; emitir veredicto, nunca modificar.                        |
| Seguridad / performance | Arquitectura, riesgos, decisiones, pruebas y [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md).                                                                                                                                                          | Hallazgos con evidencia; no cambios no autorizados.                    |
| IA / RAG                | [`04_AI_MODELS.md`](04_AI_MODELS.md), arquitectura de IA, reglas de negocio y seguridad.                                                                                                                                                                    | No asumir proveedor, fuente fiscal o capacidad productiva inexistente. |

## Salida segura

Antes de empezar, confirma: objetivo, alcance, exclusiones, fuentes, cambios preexistentes y validación. Si falta uno, no adivines: informa el bloqueo y solicita dirección.

## Referencias rápidas

- [Inventario técnico](19_PROJECT_INVENTORY.md)
- [Grafo de dependencias](20_DEPENDENCY_GRAPH.md)
- [Enciclopedia técnica](21_PROJECT_KNOWLEDGE.md)
- [Biblioteca de prompts](22_AI_PROMPT_LIBRARY.md)
- [Estado operativo](../../AI_CONTEXT.md)
- [Reglas permanentes](AI_RULES.md)
