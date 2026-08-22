# AI OS — Reglas permanentes de ContaIA

| Campo             | Valor                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Versión           | 0.1                                                                                                                                                       |
| Estado            | Borrador — reglas operativas permanentes                                                                                                                  |
| Fecha de creación | 2026-07-31                                                                                                                                                |
| Propósito         | Aplicar límites técnicos y de gobierno antes de cualquier trabajo                                                                                         |
| Fuentes canónicas | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md), [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md), decisiones y reglas de negocio aplicables |

> Este documento consolida reglas de trabajo para incorporación rápida. Cuando una regla específica sea más detallada en su fuente canónica, prevalece esa fuente. No crea un segundo protocolo de auditoría ni de estado.

## 1. Orden de trabajo obligatorio

1. **Problema → reglas de negocio → diseño → arquitectura → documentación → implementación → pruebas → validación.** No generar código de producción cuando falten reglas, contrato API, modelo de datos, criterios de aceptación o autorización.
2. Consultar primero [`AI_CONTEXT.md`](../../AI_CONTEXT.md), después las fuentes de la tarea, decisiones, riesgos y cambios preexistentes.
3. Detenerse y solicitar dirección si falta una decisión, fuente, autorización o condición de seguridad material.

## 2. Veracidad y versiones

- No inventar requisitos, cifras, estado de EWO/Sprint, modelos, APIs, resultados de pruebas, leyes, fuentes fiscales ni funciones de software.
- Diferenciar hechos comprobados, hipótesis, recomendaciones e incertidumbre.
- Verificar versiones en `package.json`, `pnpm-lock.yaml`, documentación oficial o el entorno correspondiente antes de afirmarlas.
- Las recomendaciones de modelos de IA son perfiles de proceso; confirmar disponibilidad, modelo y herramientas antes de usarlo. Ver [`04_AI_MODELS.md`](04_AI_MODELS.md).

## 3. Arquitectura y datos no negociables

- **Tenant isolation es obligatorio:** toda lectura/escritura sensible debe respetar Empresa, membresía, permisos y filtros tenant-safe.
- **Atomicidad:** operaciones que deben cambiar juntas se ejecutan en una transacción; no dejar agregados CFDI, `Document` y `Job` parcialmente actualizados.
- **Idempotencia:** reintentos y concurrencia deben converger de forma explícita; para transiciones críticas `updateMany` debe confirmar `count === 1`.
- **CFDI:** usar `create()` para la cabecera del agregado; no reusar una cabecera preexistente ni reemplazar la exclusión con `upsert({ update: {} })`.
- **Efectos externos:** separar commit de publicación; no asumir entrega garantizada sin outbox/reconciliación aprobada.
- **Dependencias:** respetar las fronteras de módulos y los adaptadores (`StorageAdapter`, `JobsQueueAdapter`); no acoplar un consumidor a SDKs o infraestructura no autorizada.

Las reglas detalladas de D-007 y del Bloque E viven en [`brain/DECISIONS.md`](../../brain/DECISIONS.md) y el [Addendum EWO-005](../engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md).

## 4. Auditoría y roles de IA

| Rol         | Puede hacer                                                                                                            | No puede hacer                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| ChatGPT     | Planear, diseñar, comparar alternativas, redactar Work Orders y prompts.                                               | Modificar repositorio, ejecutar comandos o marcar `PASSED`.                                    |
| Claude      | Implementar alcance autorizado, ejecutar validaciones y corregir hallazgos; realizar cierre administrativo autorizado. | Ampliar alcance, auditar su propio trabajo o marcar `PASSED` sin veredicto Codex.              |
| Codex       | Auditar evidencia real y emitir `PASSED`, `FAILED` o `CHANGES_REQUESTED`.                                              | Modificar archivos, migrar, ejecutar operaciones mutantes, crear auditorías o cambiar estados. |
| Gemini      | Analizar UX, accesibilidad y alternativas frontend.                                                                    | Ratificar reglas de negocio, seguridad o contratos.                                            |
| Antigravity | Ejecutar experimentos aislados y reproducibles.                                                                        | Cambiar sistemas/datos compartidos o sustituir pruebas.                                        |
| Gravity     | Dar segunda opinión adversarial en riesgos altos.                                                                      | Ratificar decisiones o sustituir evidencia primaria.                                           |

- La auditoría es siempre **`READ ONLY`**, independiente y basada en Work Order, criterios, código, pruebas y fuentes aplicables.
- Ninguna tarea se autocertifica. Una auditoría debe ocurrir antes del **commit de cierre** y antes de marcar una tarea `PASSED`; un commit no es evidencia de aprobación.
- El cierre administrativo autorizado es documental: no se aprovecha para cambiar producción, pruebas o alcance.

## 5. Reglas de prompts

Todo prompt de ContaIA debe declarar:

- IA recomendada, modelo recomendado, nivel de razonamiento y estado del prompt.
- Modo: planificación, implementación controlada, auditoría `READ ONLY`, cierre administrativo o experimento aislado.
- Objetivo verificable, fuentes obligatorias, alcance, exclusiones, restricciones y entregable.
- Validaciones esperadas, riesgos y condición de bloqueo.

Un prompt no autoriza un cambio por sí mismo, no mezcla roles incompatibles y no omite la fuente de estado vivo. Plantillas: [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md).

## 6. Reglas de Git

- Revisar `git status --short`, branch/HEAD cuando aplique, y cambios preexistentes antes de editar.
- No revertir, sobrescribir, añadir, confirmar, publicar, migrar ni ejecutar acciones destructivas sin autorización explícita del alcance.
- Mantener cambios atómicos, limitados a la Work Order y sin archivos ajenos.
- Antes de entregar un cambio autorizado, ejecutar las validaciones proporcionales indicadas por la Work Order y `git diff --check`.
- Una auditoría `READ ONLY` no hace `git add`, commit, push, migraciones ni SQL mutante.

## 7. Reglas de documentación

- Una fuente canónica por tipo de información: estado en `AI_CONTEXT.md`, contexto en `MASTER_CONTEXT.md`, decisiones/preguntas/riesgos en `brain/`, historial en `CHANGELOG.md`.
- Enlazar información existente en vez de duplicarla; usar rutas y anclas verificadas, no numeración asumida.
- No reescribir auditorías ni estados históricos para ocultar fallos.
- Todo documento nuevo debe tener propósito, control documental, fuentes y referencias cruzadas reales.
- Actualizar solo los documentos autorizados por el alcance. Si una fuente obligatoria queda fuera de alcance, declarar la actualización pendiente; no editarla implícitamente.

## 8. Definition of Ready

Antes de iniciar implementación, auditoría o cambio documental, debe existir:

- [ ] Objetivo, alcance, exclusiones y autoridad que lo aprobó.
- [ ] Estado actual consultado en `AI_CONTEXT.md` y detalle EWO/checklist si aplica.
- [ ] Reglas de negocio, decisiones, riesgos, contratos y archivos afectados identificados.
- [ ] Impacto en datos, API, frontend, seguridad, pruebas y documentación evaluado.
- [ ] Estrategia de validación y evidencia de salida definida.
- [ ] Árbol de trabajo y cambios preexistentes revisados.

## 9. Definition of Done

Una tarea no está terminada solo porque compila. Debe cumplir, según su alcance:

- [ ] Criterios de aceptación y reglas de negocio satisfechos.
- [ ] Diseño, datos, API, seguridad, tenancy e idempotencia preservados.
- [ ] Pruebas y validaciones acordadas ejecutadas o limitaciones declaradas.
- [ ] Documentación autorizada actualizada, con enlaces reales y sin duplicar estado.
- [ ] Auditoría independiente `READ ONLY` emitida cuando el proceso la exige.
- [ ] Cierre administrativo autorizado, si corresponde, realizado sin cambiar producción.
- [ ] Riesgos, preguntas o deuda restante registrados en su fuente canónica.

## Referencias cruzadas

- [Punto de entrada](00_AI_START_HERE.md)
- [Memoria rápida](AI_MEMORY.md)
- [Inicio rápido por rol](18_QUICK_START_FOR_NEW_AI.md)
- [Modelos de IA](04_AI_MODELS.md)
- [Biblioteca de prompts](22_AI_PROMPT_LIBRARY.md)
- [Grafo de dependencias](20_DEPENDENCY_GRAPH.md)
- [Enciclopedia técnica](21_PROJECT_KNOWLEDGE.md)
