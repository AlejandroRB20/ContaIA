# AI OS — Modelos y selección de IA

## Control del documento

| Campo             | Valor                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Versión           | 0.1                                                                                        |
| Estado            | Borrador — catálogo operativo de IA colaboradora                                           |
| Fecha de creación | 2026-07-31                                                                                 |
| Propósito         | Seleccionar la IA adecuada para planear, implementar, validar o auditar trabajo de ContaIA |
| Alcance           | IA que colabora en el repositorio; no modelos ni agentes del producto ContaIA              |

> Los nombres y perfiles de esta tabla fueron definidos para el flujo operativo de ContaIA. No prueban disponibilidad, precio ni capacidades actuales de un proveedor. Antes de usar una IA, confirma el modelo, acceso, herramientas y fecha; registra cualquier diferencia en el encargo. La arquitectura de IA para usuarios finales pertenece a [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md).

## 1. Regla de selección

La IA se elige por el tipo de responsabilidad, no por preferencia. El protocolo de autoridad, auditoría y cierre es [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md): ninguna IA reemplaza al responsable de producto, las fuentes oficiales ni la revisión humana.

| IA          | Modelo recomendado                                      | Razonamiento operativo | Rol principal                                                |
| ----------- | ------------------------------------------------------- | ---------------------- | ------------------------------------------------------------ |
| ChatGPT     | GPT-5.5                                                 | Máximo                 | Producto, arquitectura, planeación y Work Orders             |
| Claude      | Opus 4.1                                                | Máximo                 | Implementación controlada y documentación técnica autorizada |
| Codex       | GPT-5.5 High                                            | Alto                   | Auditoría técnica independiente `READ ONLY`                  |
| Gemini      | 2.5 Pro                                                 | Alto                   | Frontend, UX y contraste de alternativas visuales            |
| Antigravity | Modelo disponible; verificar antes de usar              | Depende del modelo     | Validación empírica y reproducción controlada                |
| Gravity     | Modelo disponible con créditos; verificar antes de usar | Depende del modelo     | Segunda revisión de alto riesgo                              |

## 2. Perfiles de uso

### ChatGPT — GPT-5.5

| Aspecto               | Guía operativa                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Propósito             | Convertir un problema en reglas, diseño, Work Order, criterios de aceptación y plan verificable.                         |
| Fortalezas esperadas  | Síntesis de contexto amplio, diseño entre dominios, análisis de riesgos y redacción estructurada.                        |
| Debilidades o límites | No reemplaza evidencia del repositorio, pruebas reales, fuentes fiscales oficiales ni ratificación humana.               |
| Úsalo cuando          | Se necesite definir alcance, comparar alternativas, preparar un prompt o reconciliar documentación antes de implementar. |
| No lo uses cuando     | La tarea sea certificar una implementación, ejecutar una migración o decidir una regla fiscal sin fuente validada.       |
| Ejemplos de uso       | Diseñar una EWO; proponer contratos API; preparar una corrección documentada de hallazgos.                               |
| Ejemplos de tareas    | Análisis de impacto de D-007; definición de criterios de aceptación para un módulo; plan de pruebas.                     |

### Claude — Opus 4.1

| Aspecto               | Guía operativa                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Propósito             | Implementar el alcance autorizado, ejecutar pruebas pertinentes y preparar el cierre administrativo autorizado.             |
| Fortalezas esperadas  | Construcción de cambios acotados de backend, pruebas y documentación técnica conectada al código.                           |
| Debilidades o límites | No debe ampliar alcance, ratificar decisiones ni auditar su propio trabajo.                                                 |
| Úsalo cuando          | Existe una Work Order completa, archivos delimitados y criterios de aceptación verificables.                                |
| No lo uses cuando     | Falte una regla de negocio, una decisión técnica o autorización para cambiar producción, datos o migraciones.               |
| Ejemplos de uso       | Implementar un servicio NestJS; agregar pruebas unitarias; aplicar una corrección solicitada por auditoría.                 |
| Ejemplos de tareas    | Crear una validación XML autorizada; extender un repositorio Prisma; actualizar el checklist después de una implementación. |

### Codex — GPT-5.5 High

| Aspecto               | Guía operativa                                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Propósito             | Auditar de forma independiente el cumplimiento de alcance, invariantes, seguridad, pruebas y documentación.                      |
| Fortalezas esperadas  | Revisión crítica de código y contratos, detección de regresiones y validación contra fuentes reales del repositorio.             |
| Debilidades o límites | En modo auditoría es `READ ONLY`: no corrige, no cierra tareas, no ejecuta operaciones mutantes y no sustituye al implementador. |
| Úsalo cuando          | Una tarea está `READY_FOR_AUDIT`, hay Work Order, criterios de aceptación y evidencia revisable.                                 |
| No lo uses cuando     | Se requiere implementar, modificar migraciones, preparar un cierre administrativo o decidir unilateralmente el alcance.          |
| Ejemplos de uso       | Auditar tenant isolation; revisar atomicidad de una transacción; contrastar tests con invariantes D-007.                         |
| Ejemplos de tareas    | Verificar un `updateMany.count === 1`; revisar una migración versionada; emitir `PASSED`, `FAILED` o `CHANGES_REQUESTED`.        |

### Gemini — 2.5 Pro

| Aspecto               | Guía operativa                                                                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Propósito             | Explorar alternativas de frontend, UX, accesibilidad y consistencia visual antes de una implementación autorizada.      |
| Fortalezas esperadas  | Comparación de flujos, componentes, estados de interfaz y explicación visual de alternativas.                           |
| Debilidades o límites | No es fuente de autoridad para reglas de negocio, seguridad, accesos, contratos API ni aceptación final.                |
| Úsalo cuando          | Se requiera analizar un flujo de usuario, jerarquía visual, responsive design o accesibilidad.                          |
| No lo uses cuando     | El cambio implique lógica de dominio, aislamiento multiempresa, decisión fiscal o revisión final de seguridad.          |
| Ejemplos de uso       | Comparar vacíos, errores y estados de carga; revisar un flujo de carga de documentos; proponer variantes de navegación. |
| Ejemplos de tareas    | Análisis de UX de Documentos; especificación de componentes React; revisión de etiquetas y foco accesible.              |

### Antigravity — modelo disponible

| Aspecto               | Guía operativa                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Propósito             | Ejecutar validaciones empíricas acotadas para confirmar o refutar una hipótesis técnica.                                                   |
| Fortalezas esperadas  | Reproducción independiente, experimentos controlados y contraste de comportamiento observable.                                             |
| Debilidades o límites | El modelo, acceso y herramientas no están fijados en este documento; sus resultados no sustituyen pruebas versionadas ni auditoría formal. |
| Úsalo cuando          | Exista una pregunta técnica concreta que requiera observación reproducible.                                                                |
| No lo uses cuando     | El experimento pueda modificar producción, datos compartidos, migraciones o el estado de una EWO.                                          |
| Ejemplos de uso       | Verificar comportamiento de una dependencia; reproducir una condición de concurrencia en entorno aislado.                                  |
| Ejemplos de tareas    | Confirmar semántica de una API de BullMQ; caracterizar una restricción de Prisma con datos efímeros.                                       |

### Gravity — modelo disponible con créditos

| Aspecto               | Guía operativa                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Propósito             | Obtener una segunda revisión independiente para decisiones, diseño o hallazgos de alto riesgo.                   |
| Fortalezas esperadas  | Contraste adversarial de supuestos y detección de omisiones antes de una decisión costosa.                       |
| Debilidades o límites | El modelo y disponibilidad dependen de créditos; no debe bloquear trabajo normal ni actuar como autoridad única. |
| Úsalo cuando          | Haya impacto crítico, conflicto entre análisis, cambio irreversible o necesidad de una segunda opinión.          |
| No lo uses cuando     | La tarea sea rutinaria, tenga evidencia concluyente o no justifique su costo y tiempo.                           |
| Ejemplos de uso       | Revisión de arquitectura de concurrencia; segunda lectura de un diseño de seguridad.                             |
| Ejemplos de tareas    | Evaluar mitigaciones para Q-001; revisar un cambio de fronteras transaccionales; contrastar un hallazgo `ALTO`.  |

## 3. Matriz de decisión

| Tipo de tarea                                             | IA principal        | Apoyo o control                                        | No delegar a IA                                 |
| --------------------------------------------------------- | ------------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Visión, alcance, roadmap o Work Order                     | ChatGPT             | Responsable de producto                                | Ratificación final de alcance                   |
| Arquitectura o diseño entre módulos                       | ChatGPT             | Codex o Gravity si el riesgo es alto                   | Decisión arquitectónica final                   |
| Implementación backend, Prisma, NestJS o pruebas          | Claude              | Codex antes de cerrar                                  | Auditoría del propio implementador              |
| Auditoría de código, migración, seguridad o documentación | Codex               | Gravity para segunda opinión crítica                   | Corrección durante la auditoría                 |
| Frontend, UX, accesibilidad o diseño visual               | Gemini              | ChatGPT para alcance; Codex para auditoría técnica     | Autorización de reglas de negocio               |
| Experimento técnico aislado                               | Antigravity         | Codex revisa evidencia si afecta diseño                | Cambios en datos o infraestructura compartida   |
| Riesgo crítico o desacuerdo técnico                       | Gravity             | ChatGPT consolida; Product Owner decide                | Ratificación automática                         |
| Regla fiscal, contable o legal                            | Ninguna por sí sola | Fuente oficial y responsable de producto               | Inventar criterio o citar memoria no verificada |
| Estado de tarea, sprint o auditoría                       | Ninguna por sí sola | [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y checklist EWO | Inferirlo desde una conversación                |

## 4. Selección automática

1. Clasifica la tarea: planeación, implementación, auditoría, frontend, experimento o segunda opinión.
2. Revisa restricciones: datos sensibles, alcance autorizado, necesidad de `READ ONLY`, costo y evidencia requerida.
3. Aplica la matriz; si hay regla fiscal, estado operativo o ratificación, consulta primero su fuente canónica.
4. Registra en el encargo la IA, modelo exacto, nivel de razonamiento, rol, fecha y motivo de selección.
5. Si el modelo recomendado no está disponible, no simules su resultado: selecciona una alternativa compatible y declara la limitación.

## 5. Referencias cruzadas

- [`00_AI_START_HERE.md`](00_AI_START_HERE.md) — orden de lectura y restricciones.
- [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md) — contexto técnico y de producto.
- [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md) — responsabilidades y límites de los roles de IA.
- [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md) — IA y RAG del producto, distinta de este catálogo.
- [`brain/DECISIONS.md`](../../brain/DECISIONS.md) — decisiones arquitectónicas ratificadas.
