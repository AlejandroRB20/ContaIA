# AI OS — Empieza aquí

## Control del documento

| Campo                | Valor                                                              |
| -------------------- | ------------------------------------------------------------------ |
| Versión              | 0.3                                                                |
| Estado               | Borrador — punto de entrada preparado para auditoría independiente |
| Fecha de creación    | 2026-07-31                                                         |
| Última actualización | 2026-07-31                                                         |
| Propósito            | Incorporar a una IA sin perder alcance, trazabilidad ni seguridad  |

## Objetivo del AI OS

El AI OS permite que una IA entienda qué debe hacer, dónde encontrar la fuente válida y qué límites debe respetar. Orienta el trabajo; no autoriza cambios ni sustituye las fuentes oficiales del proyecto.

## Orden obligatorio de lectura

1. Lee este documento al entrar al proyecto.
2. Antes de ejecutar cualquier trabajo, lee [`AI_CONTEXT.md`](../../AI_CONTEXT.md): es la única fuente de estado vivo.
3. Lee [`AI_MEMORY.md`](AI_MEMORY.md) para recuperar el contexto de cinco minutos y [`AI_RULES.md`](AI_RULES.md) para los límites permanentes.
4. Consulta el [índice maestro del AI OS](README.md), el [inicio rápido por rol](18_QUICK_START_FOR_NEW_AI.md) y [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md).
5. Lee únicamente los documentos especializados que exige la tarea.

## Reglas que nunca pueden romperse

- No inventes requisitos, estados, fuentes fiscales, resultados de pruebas ni decisiones.
- No modifiques fuera del alcance autorizado ni reviertas cambios ajenos.
- No marques una tarea como `PASSED` sin la auditoría independiente definida en [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md).
- Respeta aislamiento por Empresa, RBAC, mínimo privilegio y protección de datos.
- La IA no decide ni ejecuta acciones contables, fiscales o sensibles; propone y declara incertidumbre cuando corresponda.
- Registra cada decisión, pregunta, riesgo y cambio en su fuente canónica; no crees registros paralelos.

## Incorporación de una nueva IA

1. Lee el estado vivo y confirma objetivo, alcance y siguiente paso.
2. Identifica la fuente de producto, negocio, arquitectura y EWO que aplica.
3. Revisa el árbol de trabajo antes de editar; los cambios existentes no se asumen propios.
4. Define la evidencia y validación necesarias antes de actuar.
5. Si falta una regla, autorización o fuente, detente y solicita dirección.

## Qué leer según la tarea

| Tarea                             | Lectura adicional obligatoria                                                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Producto o UX                     | [`docs/01_PRD.md`](../01_PRD.md), reglas `BR-*` y documentación UX aplicable                                                                                                                           |
| Backend, API, datos o migraciones | [`docs/07_SOFTWARE_ARCHITECTURE.md`](../07_SOFTWARE_ARCHITECTURE.md), [`docs/08_API_DESIGN.md`](../08_API_DESIGN.md), [`docs/09_DATABASE_DESIGN.md`](../09_DATABASE_DESIGN.md) y decisiones aplicables |
| CFDI o XML                        | Checklist de EWO-005, Addendum del Bloque E, D-007 y reglas `BR-DOC-*`, `BR-XML-*`, `BR-CFDI-*`                                                                                                        |
| IA de producto                    | [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md), reglas `BR-IA-*` y seguridad de IA                                                                                                           |
| Seguridad                         | [`docs/11_SECURITY_ARCHITECTURE.md`](../11_SECURITY_ARCHITECTURE.md) y riesgos aplicables                                                                                                              |
| Auditoría                         | Work Order, checklist, criterios de aceptación, código/pruebas reales y [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                                                                                       |
| Arquitectura o impacto técnico    | [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) y [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md)                                        |
| Preparar un handoff a otra IA     | [`04_AI_MODELS.md`](04_AI_MODELS.md) y [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md)                                                                                                            |

## Comportamiento esperado y restricciones

Trabaja con evidencia, explica incertidumbre y comunica el alcance real de tu resultado. Ejecuta solo validaciones proporcionales al cambio y declara las no realizadas. No ejecutes acciones destructivas, migraciones, operaciones remotas ni cambios de estado sin autorización explícita.

## Definition of Ready

Antes de trabajar, deben estar claros:

- [ ] Objetivo, alcance y exclusiones autorizados.
- [ ] Estado y tarea vigente consultados en `AI_CONTEXT.md`.
- [ ] `AI_MEMORY.md` y `AI_RULES.md` leídos.
- [ ] Reglas, decisiones, riesgos y documentos de la tarea identificados.
- [ ] Cambios preexistentes revisados.
- [ ] Validaciones y evidencia de salida definidas.

## Referencias cruzadas

- [Índice maestro del AI OS](README.md)
- [Memoria rápida](AI_MEMORY.md) y [reglas permanentes](AI_RULES.md)
- [Inicio rápido por rol](18_QUICK_START_FOR_NEW_AI.md)
- [Inventario técnico](19_PROJECT_INVENTORY.md), [grafo de dependencias](20_DEPENDENCY_GRAPH.md) y [enciclopedia](21_PROJECT_KNOWLEDGE.md)
- [Biblioteca de prompts](22_AI_PROMPT_LIBRARY.md)
- [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md) — contexto y principios permanentes
- [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md) — ubicación de la documentación especializada
- [`brain/DECISIONS.md`](../../brain/DECISIONS.md), [`QUESTIONS.md`](../../brain/QUESTIONS.md), [`RISKS.md`](../../brain/RISKS.md)
- [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md) — reglas de documentación

Si una fuente contradice este documento, prevalece la fuente canónica indicada en el [README del AI OS](README.md#6-reglas-generales-y-fuentes-de-autoridad).
