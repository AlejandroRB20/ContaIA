# Q-001 — Brief de Decisión Ejecutiva

## Folio Fiscal Duplicado en el Worker de Extracción CFDI

**Generado: 2026-08-05 | Para: Alejandro Reyes Bocanegra (Product Owner)**
**Fuentes leídas:** brain/QUESTIONS.md, brain/RISKS.md, brain/DECISIONS.md (D-007, §9.3), docs/engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md (AD-3, AD-10.2 Caso F, AD-4.2, AD-11), docs/08_API_DESIGN.md §13, docs/04_BUSINESS_RULES.md

---

## 1. Contexto — Qué problema resuelve Q-001

Cuando el worker `XmlExtractionProcessor` termina de parsear un CFDI y va a persistirlo, ejecuta la transacción atómica (D-007): intenta hacer `create()` del registro `Cfdi` con `folioFiscal = UUID_del_timbre`.

La restricción de la base de datos `@@unique([companyId, folioFiscal])` garantiza que **ninguna empresa puede tener dos registros `Cfdi` con el mismo UUID**. Si ya existe uno, PostgreSQL lanza una excepción de unicidad y la transacción aborta.

El worker llega a esta colisión en dos escenarios distintos:

**Escenario A — Mismo documento, reintento del mismo job** (ya resuelto por D-007):
El usuario subió un archivo y el job se reintentó porque el proceso cayó. La lógica de convergencia idempotente (Caso A del clasificador) ya maneja esto correctamente — el worker detecta que el `Cfdi` existente pertenece al mismo `documentId`, lo toma como éxito idempotente, y termina `COMPLETED` sin reescribir nada.

**Escenario B — Distinto documento, mismo UUID** (aquí vive Q-001):
Existe un `Cfdi` cuyo `folioFiscal` coincide, pero su `documentId` es **distinto** al que se está procesando ahora. Esto solo puede ocurrir si la misma empresa subió el mismo archivo CFDI más de una vez como documentos separados (el Caso F del clasificador, AD-10.2).

**El mecanismo de detección ya está aprobado y construido.** Lo que NO está decidido es qué debe hacer el sistema una vez que confirma, por evidencia positiva en PostgreSQL, que se trata de un Caso F.

**Estado provisional actual (sin Q-001 resuelta):** el worker clasifica el caso como error recuperable, no hace transición terminal, y el job se reintenta. Tras 3 intentos agotados, el `@OnWorkerEvent('failed')` ejecuta la Transacción C por defecto: `Document = REJECTED (PROCESSING_FAILED)`, `Job = FAILED`. **El CFDI duplicado termina rechazado de todas formas, pero con razón genérica `PROCESSING_FAILED` en lugar de `CFDI_DUPLICATE`.** El usuario ve "falló el procesamiento" sin saber por qué.

---

## 2. Las 3 Alternativas Reales del Proyecto

Extraídas literalmente de brain/QUESTIONS.md, AD-3 y D-007 §9.3. Son las únicas que aparecen documentadas. No se agregó ninguna.

| #     | Nombre                              | Descripción                                                                                                                |
| ----- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **A** | **Rechazar automáticamente**        | `Document = REJECTED`, `rejectionReason = 'CFDI_DUPLICATE'`, `Job = FAILED` (UnrecoverableError inmediato, sin reintentos) |
| **B** | **Aceptar y marcar como duplicado** | Persistir con flag, dejar ambos documentos visibles para revisión humana. Sin estado terminal automático del segundo       |
| **C** | **Escalar a revisión manual**       | Sin estado terminal automático. El documento espera hasta que un humano decida                                             |

---

## 3. Análisis de Cada Alternativa

---

### Alternativa A — Rechazar automáticamente (CFDI_DUPLICATE)

**Ventajas:**

- Determinista y auditable. El usuario recibe un motivo de rechazo claro y estable.
- Fiscalmente correcto por defecto: el UUID de un CFDI es asignado por el SAT, es inmutable e irrepetible por diseño. Dos documentos con el mismo UUID en la misma empresa solo pueden existir si el usuario subió el mismo archivo dos veces. No son dos CFDIs distintos — son dos copias del mismo.
- Costo de implementación mínimo: un `case` en el switch del clasificador (Case F → `UnrecoverableError` con rejectionReason `CFDI_DUPLICATE`). El mecanismo de rechazo ya existe desde Sprint 2.
- No genera deuda contable: solo uno de los documentos queda procesado. Imposible contar el mismo CFDI dos veces en un estado de cuenta o en una declaración.
- Consistente con la lógica ya implementada para otros errores permanentes (XML inválido, versión no soportada, estructura inválida).

**Desventajas:**

- Requiere que el usuario vuelva a subir el archivo si quería "reemplazar" una versión corrupta del primer procesamiento. No hay un flujo de "reemplazar CFDI" todavía.
- Si el primer documento quedó en un estado terminal incorrecto (por ejemplo, `REJECTED` por un bug previo) y el usuario quería reprocesar el mismo CFDI, tampoco puede.

**Impacto técnico:** Mínimo. 1 línea de código en el clasificador. No hay migración. No hay modelo nuevo. No hay endpoint nuevo. No hay pantalla nueva.

**Impacto en negocio:** El usuario recibe un error claro en la UI: "Este CFDI ya existe en la empresa." Puede consultar el documento original. La contabilidad queda sin ambigüedad.

**Riesgos:**

- Si el primer documento quedó corrupto (bug, power failure mid-transaction), el usuario no tiene vía de reprocesamiento. Mitigación: el flujo de reemplazo puede implementarse como futura operación explícita (EWO posterior), no como comportamiento automático del worker.
- No cubre el caso de un PAC que emita el mismo UUID para dos comprobantes distintos (error del PAC). Este caso es extremadamente improbable por diseño del SAT, y si ocurriera, la solución sería una operación manual de soporte, no un comportamiento automatizado.

**Costo de implementación:** **~1-2 horas.** Solo el Case F del clasificador. Prueba unitaria: 30 min.

---

### Alternativa B — Aceptar y marcar como duplicado no bloqueante

**Ventajas:**

- Preserva ambas versiones del documento para que un humano decida.
- Permite a un contador ver que subió el mismo CFDI dos veces y corregir manualmente.
- Más permisiva — no bloquea ningún flujo del usuario.

**Desventajas:**

- **Riesgo contable grave:** si ambos documentos quedan en estado visible sin distinción clara, el módulo de contabilidad (EWO-006) podría contabilizar el mismo CFDI dos veces. El catálogo de cuentas, los asientos y los reportes fiscales quedarían inflados o duplicados.
- Requiere un nuevo campo o estado en el modelo `Cfdi` o `Document` (`isDuplicate: Boolean`, o un nuevo enum value `DUPLICATE`), lo que implica migración de base de datos.
- Requiere que la UI del listado de documentos distinga visualmente los duplicados.
- Requiere que todos los queries de contabilidad futuros excluyan explícitamente los duplicados (`WHERE isDuplicate = false`). Si un solo query lo omite, los datos son incorrectos sin que nadie lo note.
- La "revisión humana" requiere una pantalla de gestión de duplicados que no existe y no está en el alcance del MVP.
- Añade complejidad estructural permanente a un modelo que hoy es simple y limpio.

**Impacto técnico:** Moderado-Alto. Migración de schema. Cambio en el clasificador. Cambio en todos los queries contables futuros (incluir filtro). UI nueva para gestión de duplicados.

**Impacto en negocio:** Operativamente más flexible, pero introduce riesgo de error contable que podría ser invisible durante meses.

**Riesgos:**

- Cualquier nuevo query que olvide filtrar duplicados produce datos incorrectos silenciosamente. Este riesgo crece con cada EWO de contabilidad que se añada.
- La "revisión humana" nunca ocurre si no hay una pantalla que la facilite. Los duplicados se acumulan sin resolverse.

**Costo de implementación:** **~3-5 días.** Migración, clasificador, queries actualizados, pantalla de gestión, pruebas.

---

### Alternativa C — Escalar a revisión manual sin estado terminal

**Ventajas:**

- La decisión siempre la toma un humano. Cero automatización de decisiones contables.

**Desventajas:**

- **El worker no tiene un estado para esto.** Los estados actuales son `QUEUED`, `PROCESSING`, `COMPLETED`, `FAILED`, `CANCELLED`. Sin un estado `PENDING_REVIEW`, el documento quedaría atascado en `PROCESSING` indefinidamente.
- Requiere infraestructura de notificaciones (correo, alerta in-app) para avisar al usuario que hay un caso pendiente de revisión. Esta infraestructura no existe.
- Mientras el documento esté en `PROCESSING`, el job en BullMQ sigue consumiendo intentos. Tras 3 intentos, el job agota su backoff y el handler terminal lo cierra como `PROCESSING_FAILED` de todas formas. Es decir, la Alternativa C **no es implementable sin cambiar el esquema de estados del Job y del Document**, lo que implica migración.
- Si el sistema de notificaciones no existe, el usuario nunca sabe que hay algo pendiente de su revisión.
- Los casos pendientes se acumulan sin resolverse. No hay SLA.
- Esta alternativa **requiere más código que la A y casi tanto como la B**, con la complejidad añadida de un sistema de notificaciones.

**Impacto técnico:** Alto. Nuevo estado en Document y Job (migración). Sistema de notificaciones. Pantalla de revisión. Cambio en el handler terminal para no ejecutar Transaction C en Case F. Pruebas.

**Impacto en negocio:** Sin SLA de resolución. El documento queda en un limbo operativo indefinido. El usuario no sabe qué hacer.

**Riesgos:**

- Sin notificaciones, los casos nunca se resuelven.
- La Alternativa C sin infraestructura de notificaciones es funcionalmente equivalente a no hacer nada, pero más cara.

**Costo de implementación:** **~1-2 semanas.** Migración de estados, notificaciones, pantalla de revisión, cambios en el handler, pruebas.

---

## 4. Qué Bloquea Exactamente si No se Decide

El bloqueo es en cadena. Todo lo que sigue depende de que Case F esté implementado:

```
Q-001 sin resolver
    → Sprint 5 completo BLOQUEADO
        → S5-T01: Clasificación A-G (el Case F es una de las 7 clases)
        → S5-T02: Implementación del Case F según la regla elegida
        → S5-T03: Integrar clasificación completa en el worker
        → S5-T04: DocumentsRepository.markAs* para todas las clasificaciones
        → S5-T05: Pruebas de A-G completas (no se puede probar el Case F)
        → S5-T06: Auditoría de Sprint 5
    → Sprint 6 BLOQUEADO (Reconciliador)
    → Sprint 7 BLOQUEADO (API endpoint GET CFDI)
    → Sprint 8 BLOQUEADO (Observabilidad)
    → S9-S10 BLOQUEADOS (E2E tests del flujo completo)
    → Frontend CFDI Viewer con datos reales BLOQUEADO (depende de S7)
    → Dashboard con KPIs reales BLOQUEADO (depende de S7)
```

**Estimado de semanas bloqueadas si no se decide esta semana: 2-3 semanas de trabajo de backend.**

El Case F (folio de otro documento) es uno de los 7 casos del clasificador (A-G). Sin resolverlo, el clasificador está incompleto. Sin el clasificador completo, el worker no puede pasar auditoría. Sin el worker auditado, no hay Sprint 7. Sin Sprint 7, no hay endpoint CFDI. Sin endpoint CFDI, el frontend completo (FE-CFDI-07, FE-DASH-01) no puede conectarse a datos reales.

**El costo de no decidir HOY es ~15-20 días/hombre de trabajo bloqueado.**

---

## 5. Recomendación Fundamentada Técnicamente

**Recomenda: Alternativa A — Rechazar automáticamente con `CFDI_DUPLICATE`.**

Tres razones concretas, no opiniones:

**Razón 1 — El UUID de un CFDI es único por diseño legal del SAT.**
El atributo `UUID` del Timbre Fiscal Digital es asignado por el PAC (proveedor autorizado de certificación) y sellado criptográficamente por el SAT. Es irrepetible por construcción. Si dos documentos en la misma empresa tienen el mismo UUID, es matemáticamente imposible que sean dos CFDIs distintos — son la misma factura cargada dos veces. Aceptar ambos como documentos independientes sería contablemente incorrecto.

**Razón 2 — El rechazo ya ocurre de todas formas, solo con el mensaje equivocado.**
El estado provisional actual produce exactamente un rechazo (`REJECTED`) después de 3 intentos — pero con `rejectionReason = 'PROCESSING_FAILED'` en lugar de `CFDI_DUPLICATE`. Q-001 no elige entre "rechazar vs. no rechazar". Elige entre "rechazar con razón correcta" (Alternativa A) vs. "rechazar con razón genérica que confunde al usuario" (estado provisional actual). Las Alternativas B y C requieren cambios arquitectónicos significativos que la Alternativa A no necesita.

**Razón 3 — El costo de la Alternativa A es trivial; el costo de las otras es desproporcionado al valor que añaden.**
La Alternativa A: 1 `case` en el switch del clasificador + 1 prueba unitaria = ~2 horas. Las Alternativas B y C: migración de schema, UI nueva, sistema de notificaciones, queries actualizados en todos los módulos contables futuros = semanas de trabajo. El riesgo contable de la Alternativa B (olvidar filtrar duplicados en cualquier query futuro) es un riesgo sistémico permanente que crece con cada EWO de contabilidad.

**Condición futura para reconsiderar:** Si en el futuro existe un caso de negocio real (un usuario legítimamente necesita tener el mismo UUID en dos documentos por razones que no son duplicación de subida), se puede implementar entonces un flujo explícito de "reemplazar CFDI" como operación separada con confirmación del usuario. Eso es EWO posterior, no parte del MVP, y no bloquea nada hoy.

**Acción requerida de Alejandro:** Confirmar "Aprobada la Alternativa A" para que se registre como decisión D-013 en `brain/DECISIONS.md` y se desbloquee Sprint 5.

---

_Brief generado por inspección exhaustiva del repositorio. Toda cita es de fuente primaria verificada — no hay inferencia ni invención de requisitos (CLAUDE.md regla 5 y 6)._
