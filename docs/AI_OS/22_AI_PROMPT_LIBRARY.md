# AI OS — Biblioteca oficial de prompts de ContaIA

| Campo                | Valor                                                                     |
| -------------------- | ------------------------------------------------------------------------- |
| Estado               | Biblioteca operativa reutilizable                                         |
| Fecha de creación    | 2026-07-31                                                                |
| Alcance              | IA colaboradora del repositorio; no prompts ni agentes de IA del producto |
| Fuente de roles      | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                                  |
| Selección de modelos | [`04_AI_MODELS.md`](04_AI_MODELS.md)                                      |
| Estado operativo     | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                                    |

> Los modelos recomendados son perfiles de trabajo del proyecto, no una garantía de disponibilidad, precio o capacidad actual. Antes de usar uno, confirma el modelo, acceso, herramientas y fecha. Si difiere, decláralo en el encargo; no simules el modelo recomendado.

## Índice

1. [Reglas de uso](#1-reglas-de-uso)
2. [Cabecera obligatoria](#2-cabecera-obligatoria)
3. [Arquitectura e ingeniería](#3-arquitectura-e-ingeniería)
4. [Calidad y mantenimiento](#4-calidad-y-mantenimiento)
5. [Prompts por IA](#5-prompts-por-ia)
6. [Proceso: EWOs y sprints](#6-proceso-ewos-y-sprints)
7. [Referencias cruzadas](#7-referencias-cruzadas)

## 1. Reglas de uso

1. Lee primero [`00_AI_START_HERE.md`](00_AI_START_HERE.md) y confirma el estado en [`AI_CONTEXT.md`](../../AI_CONTEXT.md).
2. Incluye siempre la cabecera de [§2](#2-cabecera-obligatoria) y la plantilla específica de la categoría.
3. Un prompt no autoriza por sí mismo cambios de código, migraciones, infraestructura, estado de EWO o acciones externas.
4. No inventes reglas fiscales, contables, legales, contratos API, modelos, estado de sprint ni resultados de pruebas. Si falta una fuente, repórtalo como bloqueo.
5. ChatGPT planea; Claude implementa únicamente alcance autorizado; Codex audita de forma independiente `READ ONLY`; el responsable de producto ratifica alcance, decisiones y cierres. El detalle obligatorio vive en [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md).
6. Para implementación, delimita archivos autorizados, exclusiones, criterios de aceptación y validaciones. Para auditoría, delimita commit/branch, evidencia y prohibición de modificar.
7. Usa un prompt por objetivo auditable. No combines implementación, auditoría y cierre administrativo en un solo encargo.

## 2. Cabecera obligatoria

Precede toda plantilla de esta biblioteca con esta cabecera. Sustituye únicamente los campos entre corchetes.

```text
IA RECOMENDADA: [IA]
MODELO RECOMENDADO: [modelo; confirmar disponibilidad]
NIVEL DE RAZONAMIENTO: [Máximo | Alto | Depende del modelo]
ESTADO DEL PROMPT: [BORRADOR | LISTO PARA REVISIÓN | LISTO PARA EJECUTAR]
MODO: [PLANIFICACIÓN | IMPLEMENTACIÓN CONTROLADA | AUDITORÍA READ ONLY | CIERRE ADMINISTRATIVO | EXPERIMENTO AISLADO]

OBJETIVO:
[resultado verificable]

CONTEXTO Y FUENTES OBLIGATORIAS:
- [ruta/documento/código real]
- AI_CONTEXT.md para el estado vivo, cuando aplique

ALCANCE AUTORIZADO:
- Incluye: [lista explícita]
- Excluye: [lista explícita]

RESTRICCIONES:
- No inventes datos, reglas, resultados ni estado.
- Reporta cualquier contradicción, riesgo o dato faltante antes de actuar.
- [restricciones específicas de la categoría]

ENTREGABLE:
[formato, evidencia, pruebas y decisión esperada]
```

## 3. Arquitectura e ingeniería

### Arquitectura

| Campo                      | Guía                                                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Convertir un problema aprobado en reglas, alternativas, diseño de módulos, contratos y criterios de aceptación.       |
| Cuándo usarla              | Antes de modificar dominios, APIs, datos, seguridad, colas o dependencias compartidas.                                |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo. Codex o Gravity solo como contraste de alto riesgo.                                       |
| Restricciones              | No implementar, ratificar decisiones ni sustituir `brain/DECISIONS.md`; consultar PRD, reglas y arquitectura vigente. |
| Plantilla base             | Añade esta sección tras la cabecera:                                                                                  |

```text
DISEÑA LA ARQUITECTURA DE:
[problema y resultado]

ANALIZA OBLIGATORIAMENTE:
1. Reglas de negocio y decisiones existentes.
2. Módulos, datos, API, seguridad, pruebas y documentación afectados.
3. Dos alternativas como máximo, con costo, riesgo y recomendación.
4. Criterios de aceptación verificables y exclusiones.

NO IMPLEMENTES CÓDIGO. Si falta una decisión, formula la pregunta exacta y detente.
```

| Ejemplo | “Diseña la integración futura de un worker XML con `JobsModule`, `XmlProcessingModule` y persistencia CFDI, sin modificar código.” |

### Backend

| Campo                      | Guía                                                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Implementar un cambio backend acotado en NestJS con pruebas y documentación necesaria.                                                 |
| Cuándo usarla              | Cuando exista Work Order autorizada, archivos delimitados y reglas de negocio completas.                                               |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo. Codex audita después.                                                                                      |
| Restricciones              | No ampliar alcance, no decidir reglas pendientes, no modificar migraciones o configuración no autorizadas, no autocertificar `PASSED`. |
| Plantilla base             |                                                                                                                                        |

```text
IMPLEMENTA ÚNICAMENTE EL ALCANCE BACKEND AUTORIZADO:
[objetivo]

ARCHIVOS AUTORIZADOS:
- [archivo/ruta]

NO MODIFICAR:
- [rutas, migraciones, documentación o módulos fuera de alcance]

CRITERIOS DE ACEPTACIÓN:
- [comportamiento]
- [seguridad/tenant/idempotencia]
- [pruebas exactas]

EJECUTA Y REPORTA: typecheck, lint, pruebas relevantes y git diff --check.
ENTREGA: resumen, archivos cambiados, evidencia y estado READY_FOR_AUDIT o BLOCKED.
```

| Ejemplo | “Implementa un servicio NestJS autorizado para validar una precondición XML, sin conectar BullMQ ni Prisma.” |

### Frontend

| Campo                      | Guía                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Diseñar o implementar experiencia React/Next.js consistente, accesible y alineada al contrato API existente.      |
| Cuándo usarla              | Para rutas, componentes, formularios, estados de carga/error, responsive y accesibilidad.                         |
| IA / modelo / razonamiento | Gemini · 2.5 Pro · Alto para UX/diseño; Claude para implementación autorizada; Codex para auditoría técnica.      |
| Restricciones              | No inventar endpoints, permisos ni modelos de negocio; no tratar prototipos `demo` como funcionalidad productiva. |
| Plantilla base             |                                                                                                                   |

```text
DISEÑA O IMPLEMENTA EL FLUJO FRONTEND:
[ruta, usuario y resultado]

USA SOLO:
- Contratos API existentes: [rutas/tipos]
- Componentes/hook existentes: [rutas]

DEFINE O VALIDA:
- Estados vacío, carga, error, éxito y teclado/foco.
- Responsividad y accesibilidad.
- Claves e invalidaciones de React Query, si aplica.

NO CREES ENDPOINTS NI REGLAS DE NEGOCIO. Reporta los contratos faltantes como bloqueo.
```

| Ejemplo | “Revisa el flujo de carga de documentos local y enumera las brechas de UX y accesibilidad sin modificarlo.” |

### Base de datos

| Campo                      | Guía                                                                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Objetivo                   | Diseñar o implementar cambios de modelo de datos, invariantes, migración y rollback.                                                             |
| Cuándo usarla              | Solo después de definir reglas de negocio, cardinalidad, tenant isolation y estrategia de despliegue.                                            |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo para diseño; Claude · Opus 4.1 · Máximo para cambio autorizado; Codex audita.                                         |
| Restricciones              | No crear migración sin decisión y plan; no usar `upsert({ update: {} })` donde contradiga invariantes; no ejecutar migraciones sin autorización. |
| Plantilla base             |                                                                                                                                                  |

```text
ANALIZA/IMPLEMENTA EL CAMBIO DE DATOS:
[objetivo]

DEBES DOCUMENTAR:
- Modelo, relaciones, índices, restricciones y tenancy.
- Migración versionada y rollback.
- Compatibilidad API/frontend y datos existentes.
- Pruebas unitarias/integración necesarias.

NO EJECUTES SQL, MIGRACIONES NI CAMBIES schema.prisma FUERA DEL ALCANCE AUTORIZADO.
```

| Ejemplo | “Diseña la política y el cambio de datos para `folioFiscal` duplicado; no elijas una política sin decisión de producto.” |

### BullMQ

| Campo                      | Guía                                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Diseñar o implementar publicación, consumo, reintentos, estados y reconciliación de jobs.                                                   |
| Cuándo usarla              | Al cambiar `JobsModule`, contratos de cola, worker o recuperación ante fallos.                                                              |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo para diseño; Claude · Opus 4.1 · Máximo para implementación; Codex para auditoría.                               |
| Restricciones              | Distinguir productor de worker; no declarar que existe consumer si no está registrado; preservar idempotencia y transiciones `count === 1`. |
| Plantilla base             |                                                                                                                                             |

```text
TRABAJA SOBRE EL FLUJO BULLMQ:
[cola, productor o worker]

VERIFICA:
- Contrato del job, identificación determinística y estado en PostgreSQL.
- Redis habilitado/deshabilitado, reintentos, backoff y fallos.
- Efectos post-commit, reconciliación y necesidad de outbox.
- Pruebas de duplicado, fallo y recuperación.

NO AGREGUES UN WORKER NI CAMBIES RETRIES SIN AUTORIZACIÓN Y EVIDENCIA.
```

| Ejemplo | “Diseña criterios de aceptación para el futuro consumer de `xml-extraction`, sin implementarlo.” |

### Prisma

| Campo                      | Guía                                                                                                                                          |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Cambiar o revisar acceso Prisma, repositorios, transacciones y tipos generados.                                                               |
| Cuándo usarla              | Para queries, modelos, relaciones, errores Prisma o migraciones autorizadas.                                                                  |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo para cambios acotados; Codex · GPT-5.5 High · Alto para auditoría.                                                 |
| Restricciones              | Usar el Prisma del workspace; respetar FKs compuestas tenant-safe; no ejecutar `prisma migrate` ni alterar generated client fuera de alcance. |
| Plantilla base             |                                                                                                                                               |

```text
REVISA O IMPLEMENTA EL CAMBIO PRISMA:
[repositorio/modelo/transacción]

COMPRUEBA:
- Filtros de tenant y relaciones compuestas.
- Semántica de updateMany/create/P2002 y transacción.
- Compatibilidad con schema.prisma y migraciones existentes.
- Pruebas negativas de acceso cruzado e invariantes.

NO USES CLIENTE PRISMA GLOBAL NI CREES MIGRACIÓN SIN AUTORIZACIÓN.
```

| Ejemplo | “Audita que una transición de `Job` requiera exactamente una fila modificada y clasifique el caso `count = 0`.” |

### Parser

| Campo                      | Guía                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Objetivo                   | Diseñar o implementar validación segura y extracción determinista de XML CFDI.                                                             |
| Cuándo usarla              | En tareas autorizadas de `XmlProcessingModule` o para analizar XML no confiable.                                                           |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo; Codex para auditoría de seguridad.                                                                             |
| Restricciones              | No conectar parser a worker/Prisma/BullMQ fuera de tarea; no aceptar entidades/DOCTYPE o encoding no soportado; no afirmar validación SAT. |
| Plantilla base             |                                                                                                                                            |

```text
IMPLEMENTA O REVISA EL PASO DE PARSER XML:
[validación o extracción específica]

SEGURIDAD OBLIGATORIA:
- Define límites de tamaño, encoding y formato.
- Rechaza DOCTYPE, entidades y contenido inválido según reglas autorizadas.
- Mantén función pura si el alcance no autoriza dependencias NestJS.
- Incluye pruebas positivas, negativas y de regresión.

NO INTEGRES EL RESULTADO CON CFDI, JOBS O STORAGE SIN ALCANCE EXPLÍCITO.
```

| Ejemplo | “Implementa la prevalidación de bytes XML autorizada como función pura, con pruebas para DOCTYPE y encoding inválido.” |

### Storage

| Campo                      | Guía                                                                                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Diseñar o modificar el contrato S3-compatible, URLs prefirmadas, metadatos o configuración de object storage.                                         |
| Cuándo usarla              | Al trabajar en `StorageAdapter`, MinIO/S3, carga de documentos o errores de configuración.                                                            |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo para implementación; Codex para auditoría.                                                                                 |
| Restricciones              | Mantener inversión de dependencias; no exponer secretos; no modificar Documents/BullMQ/Docker/env fuera del alcance; no asumir MinIO como producción. |
| Plantilla base             |                                                                                                                                                       |

```text
TRABAJA SOBRE STORAGE:
[objetivo]

RESPETA:
- Documents consume STORAGE_ADAPTER, nunca el SDK directamente.
- STORAGE_ENABLED=false debe fallar de forma controlada.
- Si se habilita storage, valida endpoint, puerto, bucket y credenciales antes de usarlo.
- Prueba URL prefirmada, metadatos y errores sin revelar secretos.

EXCLUYE: [rutas fuera de alcance].
```

| Ejemplo | “Revisa `S3StorageAdapter` para confirmar que el manejo de configuración incompleta es fail-fast y no revela credenciales.” |

### IA

| Campo                      | Guía                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Diseñar capacidades futuras de IA/RAG de producto con fuentes, límites y aprobación humana.                                  |
| Cuándo usarla              | Para arquitectura de agentes, recuperación de conocimiento, evaluación, privacidad o UX de explicaciones.                    |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo; Gravity para segunda opinión de alto riesgo.                                                     |
| Restricciones              | No confundir IA colaboradora con IA de producto; no inventar proveedor, modelo, fuentes, integración SAT ni criterio fiscal. |
| Plantilla base             |                                                                                                                              |

```text
DISEÑA LA CAPACIDAD IA/RAG:
[caso de uso]

DEFINE:
- Usuario, decisión humana requerida y acción prohibida.
- Fuentes permitidas, vigencia, cita y degradación segura.
- Privacidad, aislamiento por Empresa, observabilidad y evaluación.
- Contratos, riesgos y criterios de aceptación antes de código.

NO IMPLEMENTES UN PROVEEDOR NI PROMETAS UNA CAPACIDAD NO APROBADA.
```

| Ejemplo | “Diseña un flujo RAG para explicar una regla fiscal solo con fuentes curadas y cita verificable; no implementes proveedor LLM.” |

## 4. Calidad y mantenimiento

### Documentación

| Campo                      | Guía                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Crear o actualizar documentación técnica sin duplicar fuentes de autoridad.                                            |
| Cuándo usarla              | Al cerrar cambios de diseño/código, corregir enlaces o crear documentación de proceso autorizada.                      |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo para cambio autorizado; ChatGPT para estructura; Codex para auditoría READ ONLY.            |
| Restricciones              | Respetar `DOCUMENTATION_STYLE_GUIDE.md`; no alterar estado vivo sin autorización; no reescribir auditorías históricas. |
| Plantilla base             |                                                                                                                        |

```text
ACTUALIZA DOCUMENTACIÓN CON ALCANCE CONTROLADO:
[documento y propósito]

ANTES DE ESCRIBIR:
- Identifica la fuente canónica de cada hecho.
- Evita duplicar estado, decisiones o requisitos.
- Verifica enlaces y anclas locales.

CAMBIA SOLO: [archivos].
NO CAMBIES: [archivos/superficies de estado].
ENTREGA: resumen, referencias cruzadas y validación de formato/enlaces.
```

| Ejemplo | “Añade una referencia a un módulo nuevo en el inventario sin duplicar el estado del Sprint 3.” |

### Auditorías

| Campo                      | Guía                                                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Emitir un veredicto independiente sobre cumplimiento de Work Order, criterios y evidencia real.                         |
| Cuándo usarla              | Cuando la implementación está `READY_FOR_AUDIT` y existe alcance, checklist y pruebas revisables.                       |
| IA / modelo / razonamiento | Codex · GPT-5.5 High · Alto; Gravity como segunda opinión si el riesgo lo justifica.                                    |
| Restricciones              | `READ ONLY`; no corregir, crear `_FINAL_AUDIT.md`, cambiar checklist, ejecutar migraciones ni certificar sin evidencia. |
| Plantilla base             |                                                                                                                         |

```text
AUDITORÍA INDEPENDIENTE READ ONLY

OBJETO AUDITADO:
- Work Order: [ruta/contenido]
- Branch y HEAD requeridos: [valor]
- Archivos permitidos: [lista]

VERIFICA:
- Alcance, exclusiones, reglas, invariantes y pruebas.
- Código real, migraciones, documentación y git diff pertinentes.

NO MODIFIQUES NADA. ENTREGA: PASSED, FAILED o CHANGES_REQUESTED;
para cada hallazgo: severidad, ubicación, problema, impacto y corrección recomendada.
```

| Ejemplo | “Audita `JobsRepository.markAsCompleted` contra el requisito `count === 1`, sin modificar archivos.” |

### Refactor

| Campo                      | Guía                                                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Mejorar estructura interna preservando comportamiento, contratos y reglas existentes.                                   |
| Cuándo usarla              | Cuando hay deuda conocida, cobertura suficiente y alcance explícito de no cambio funcional.                             |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo para plan; Claude · Opus 4.1 · Máximo para ejecución; Codex audita.                          |
| Restricciones              | No mezclar funciones nuevas, cambios de datos o rediseño de API; no eliminar archivos sin clasificación y autorización. |
| Plantilla base             |                                                                                                                         |

```text
PLANEA/IMPLEMENTA ESTE REFACTOR SIN CAMBIO FUNCIONAL:
[objetivo y rutas]

PRESERVA:
- Contratos públicos, comportamiento, seguridad, tenancy y pruebas existentes.
- Límites de módulos y dependencias autorizadas.

DEMUESTRA:
- Antes/después de responsabilidades.
- Pruebas de regresión y ausencia de cambio de API/esquema.

DETENTE si el refactor exige una decisión arquitectónica nueva.
```

| Ejemplo | “Extrae una utilidad privada de validación sin cambiar el contrato del controlador ni el esquema Prisma.” |

### Bugfix

| Campo                      | Guía                                                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Corregir una causa raíz reproducible con una regresión protegida por prueba.                                         |
| Cuándo usarla              | Cuando existe síntoma, evidencia, alcance y comportamiento esperado.                                                 |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo; Codex para reauditoría si procede.                                                       |
| Restricciones              | No parchear síntomas sin causa; no alterar datos/migraciones/contratos fuera del ticket; no cerrar tarea sin prueba. |
| Plantilla base             |                                                                                                                      |

```text
CORRIGE EL BUG:
[síntoma reproducible]

EVIDENCIA:
- Pasos de reproducción: [pasos]
- Comportamiento esperado/actual: [detalle]
- Archivos permitidos: [lista]

ENCUENTRA LA CAUSA RAÍZ, IMPLEMENTA EL CAMBIO MÍNIMO Y AGREGA PRUEBA DE REGRESIÓN.
REPORTA riesgo de regresión, validaciones ejecutadas y estado READY_FOR_AUDIT.
```

| Ejemplo | “Corrige una transición de documento que no clasifica `count = 0`, conservando la autorización tenant-safe.” |

### Seguridad

| Campo                      | Guía                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Revisar o corregir riesgos de autenticación, autorización, secretos, entradas no confiables y dependencias. |
| Cuándo usarla              | Antes de exponer una capacidad sensible, tras un hallazgo o ante cambios en auth/storage/XML.               |
| IA / modelo / razonamiento | Codex · GPT-5.5 High · Alto para auditoría; Claude · Opus 4.1 · Máximo para corrección autorizada.          |
| Restricciones              | No explotar vulnerabilidades, exponer secretos ni modificar producción; separar auditoría y corrección.     |
| Plantilla base             |                                                                                                             |

```text
REVISA [O CORRIGE, SI ESTÁ AUTORIZADO] EL RIESGO DE SEGURIDAD:
[área]

EVALÚA:
- Autenticación, autorización, aislamiento tenant, entrada/salida y secretos.
- CSRF, cookies, cifrado, logging y errores.
- Dependencias, configuración y pruebas negativas.

CLASIFICA SOLO: CRÍTICO, ALTO, MEDIO o BAJO.
PARA CADA HALLAZGO: ubicación, problema, impacto y corrección recomendada.
```

| Ejemplo | “Audita la prevalidación XML local contra entrada hostil, sin ejecutar archivos ni modificar código.” |

### Performance

| Campo                      | Guía                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Identificar y mejorar un cuello de botella medible sin sacrificar integridad o seguridad.                                          |
| Cuándo usarla              | Cuando existen métricas, traza, caso reproducible o presupuesto de latencia/costo definido.                                        |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo para análisis; Claude · Opus 4.1 · Máximo para cambio autorizado; Antigravity para experimento aislado. |
| Restricciones              | No optimizar por intuición; no desactivar validaciones, transacciones, logs obligatorios ni pruebas para ganar tiempo.             |
| Plantilla base             |                                                                                                                                    |

```text
ANALIZA/MEJORA EL RENDIMIENTO DE:
[operación y métrica]

EVIDENCIA REQUERIDA:
- Línea base, carga, métrica y entorno.
- Hipótesis, perfilado o consulta afectada.
- Riesgo para seguridad, consistencia, costo y experiencia.

PROPÓN EL CAMBIO MÍNIMO MEDIBLE Y EL PLAN DE REGRESIÓN.
NO APLIQUES CAMBIOS SIN MÉTRICA Y AUTORIZACIÓN.
```

| Ejemplo | “Diseña una medición de listado paginado de documentos antes de proponer índices o caché.” |

### Testing

| Campo                      | Guía                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Diseñar, implementar o revisar pruebas ligadas a reglas, contratos y regresiones.                                          |
| Cuándo usarla              | Junto con implementación, corrección, auditoría o una brecha de cobertura identificada.                                    |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo para pruebas autorizadas; Codex para revisar suficiencia.                                       |
| Restricciones              | No crear tests que solo confirmen mocks irrelevantes; no declarar cobertura ejecutada si no se corrió; no esconder fallas. |
| Plantilla base             |                                                                                                                            |

```text
DISEÑA/IMPLEMENTA PRUEBAS PARA:
[regla o contrato]

INCLUYE:
- Caso feliz, límites, error, autorización/tenant y regresión cuando aplique.
- Nivel apropiado: unitario, integración, contrato o E2E.
- Datos deterministas y aislamiento de servicios externos.

INDICA LOS COMANDOS A EJECUTAR Y NO AFIRMES RESULTADOS SIN EVIDENCIA.
```

| Ejemplo | “Agrega pruebas negativas para impedir que una empresa consulte documentos de otra Empresa.” |

## 5. Prompts por IA

### Codex

| Campo                      | Guía                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Obtener una auditoría técnica independiente y basada en evidencia.                                                         |
| Cuándo usarla              | Tras implementación, antes de cierre administrativo o para revisión `READ ONLY`.                                           |
| IA / modelo / razonamiento | Codex · GPT-5.5 High · Alto.                                                                                               |
| Restricciones              | No crear/editar archivos, migrar, ejecutar SQL mutante, `git add`, commit ni cerrar estado; respetar el protocolo vigente. |
| Plantilla base             |                                                                                                                            |

```text
ACTÚA COMO AUDITOR TÉCNICO INDEPENDIENTE READ ONLY.
NO MODIFIQUES ARCHIVOS NI ESTADO.

AUDITA: [alcance]
EVIDENCIA OBLIGATORIA: [WO, checklist, Addendum, branch/HEAD, código y pruebas]
SALIDA: PASSED / FAILED / CHANGES_REQUESTED y hallazgos con severidad, ubicación, impacto y corrección.
```

| Ejemplo | “Audita una migración y sus repositorios asociados contra tenant isolation y rollback documentado.” |

### Claude

| Campo                      | Guía                                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Implementar una Work Order delimitada o ejecutar un cierre administrativo autorizado.                                                 |
| Cuándo usarla              | Cuando existe alcance aprobado y criterios verificables.                                                                              |
| IA / modelo / razonamiento | Claude · Opus 4.1 · Máximo.                                                                                                           |
| Restricciones              | No ampliar alcance, autoaduditar ni marcar `PASSED`; el cierre administrativo requiere veredicto Codex `PASSED` y no toca producción. |
| Plantilla base             |                                                                                                                                       |

```text
ACTÚA COMO IMPLEMENTADOR EN MODO IMPLEMENTACIÓN CONTROLADA.
IMPLEMENTA SOLO: [alcance]
LEE: AI_CONTEXT.md, CLAUDE.md, checklist activo y [fuentes].
EXCLUYE: [rutas/acciones].
VALIDA: [comandos/pruebas].
ENTREGA: cambios, evidencia y READY_FOR_AUDIT o BLOCKED.
```

| Ejemplo | “Implementa la tarea E5-S3-T03 con sus archivos autorizados y pruebas, sin iniciar T04.” |

### ChatGPT

| Campo                      | Guía                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| Objetivo                   | Preparar Work Orders, diseños, criterios, alternativas y prompts de handoff.                         |
| Cuándo usarla              | Antes de implementación, durante análisis de alcance o para coordinar una corrección tras auditoría. |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo.                                                                          |
| Restricciones              | No tocar repositorio, ejecutar comandos, implementar código ni marcar tareas `PASSED`.               |
| Plantilla base             |                                                                                                      |

```text
ACTÚA COMO ARQUITECTO/PRODUCT OWNER DE APOYO.
PREPARA UNA WORK ORDER PARA: [objetivo]
INCLUYE: problema, reglas, alcance/exclusiones, archivos probables, riesgos,
criterios de aceptación, pruebas y documentación a actualizar.
NO IMPLEMENTES NI RATIFIQUES DECISIONES; marca las decisiones faltantes.
```

| Ejemplo | “Redacta una Work Order para integrar el parser XML cuando T03 esté aprobada, sin iniciar trabajo.” |

### Gemini

| Campo                      | Guía                                                                         |
| -------------------------- | ---------------------------------------------------------------------------- |
| Objetivo                   | Analizar UX, interfaz, accesibilidad y alternativas visuales.                |
| Cuándo usarla              | Antes de construir una pantalla o al revisar un flujo frontend.              |
| IA / modelo / razonamiento | Gemini · 2.5 Pro · Alto.                                                     |
| Restricciones              | No decidir reglas de negocio, permisos, contratos API ni criterios fiscales. |
| Plantilla base             |                                                                              |

```text
ACTÚA COMO REVISOR UX/FRONTEND.
ANALIZA: [flujo/pantalla]
CONSIDERA: jerarquía, estados, accesibilidad, responsive, navegación y mensajes.
USA SOLO LOS CONTRATOS EXISTENTES. ENTREGA hallazgos, alternativas y criterios UX verificables.
NO IMPLEMENTES LÓGICA DE NEGOCIO.
```

| Ejemplo | “Compara dos diseños de tabla de documentos para carga, error y estado PROCESSING.” |

### Antigravity

| Campo                      | Guía                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Reproducir de forma aislada una hipótesis técnica.                                                             |
| Cuándo usarla              | Cuando una duda concreta necesita evidencia observable sin cambiar estado compartido.                          |
| IA / modelo / razonamiento | Antigravity · modelo disponible, verificar antes de usar · Depende del modelo.                                 |
| Restricciones              | No tocar producción, datos compartidos, migraciones ni estado EWO; resultado no sustituye pruebas versionadas. |
| Plantilla base             |                                                                                                                |

```text
ACTÚA COMO VALIDADOR EMPÍRICO EN ENTORNO AISLADO.
HIPÓTESIS: [afirmación falsable]
MÉTODO: [pasos, datos efímeros, versión de dependencia]
NO MODIFIQUES EL REPOSITORIO NI SISTEMAS COMPARTIDOS.
ENTREGA: observación, límite de confianza, evidencia reproducible y recomendación.
```

| Ejemplo | “Verifica en un experimento aislado cómo BullMQ representa un job retenido en estado `failed`.” |

### Gravity

| Campo                      | Guía                                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------- |
| Objetivo                   | Proveer segunda opinión adversarial para un riesgo alto o desacuerdo técnico.           |
| Cuándo usarla              | Ante diseño irreversible, riesgo crítico, decisión disputada o auditoría compleja.      |
| IA / modelo / razonamiento | Gravity · modelo disponible con créditos, verificar antes de usar · Depende del modelo. |
| Restricciones              | No sustituye decisión del Product Owner ni evidencia primaria; no usar por rutina.      |
| Plantilla base             |                                                                                         |

```text
ACTÚA COMO SEGUNDA REVISIÓN ADVERSARIAL.
DECISIÓN/HALLAZGO: [objeto]
FUENTES: [evidencia primaria]
BUSCA: supuestos no demostrados, regresiones, riesgos de seguridad/datos y alternativas.
ENTREGA: acuerdo/desacuerdo motivado, evidencia faltante y recomendación; no ratifiques la decisión.
```

| Ejemplo | “Contrasta una propuesta de reconciliación Jobs–Redis antes de convertirla en decisión.” |

## 6. Proceso: EWOs y sprints

### EWOs

| Campo                      | Guía                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Convertir un objetivo aprobado en una Engineering Work Order trazable y auditable.                                                 |
| Cuándo usarla              | Antes de iniciar una funcionalidad, corrección importante, cambio de datos o trabajo multi-módulo.                                 |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo; Product Owner ratifica.                                                                                |
| Restricciones              | No declarar tarea aprobada, iniciada o completada sin autorización y estado canónico; no mezclar planificación con implementación. |
| Plantilla base             |                                                                                                                                    |

```text
REDACTA UNA EWO PARA:
[resultado de negocio/técnico]

INCLUYE:
1. Problema, reglas, fuentes y decisiones aplicables.
2. Alcance y exclusiones inequívocas.
3. Archivos/módulos afectados, contratos, migraciones e infraestructura.
4. Tareas secuenciales, dependencias y Definition of Ready.
5. Criterios de aceptación, pruebas, riesgos y documentación.
6. Handoff: Claude implementa; Codex audita READ ONLY; Product Owner ratifica.

NO MARQUES ESTADOS OPERATIVOS NI INVENTES FECHAS.
```

| Ejemplo | “Redacta una EWO futura para un worker de extracción XML, separando parser, descarga, persistencia y recuperación.” |

### Sprints

| Campo                      | Guía                                                                                                       |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Objetivo                   | Descomponer una EWO activa en tareas pequeñas, ordenadas y con gates claros.                               |
| Cuándo usarla              | Después de que la EWO esté aprobada y antes de iniciar un bloque nuevo.                                    |
| IA / modelo / razonamiento | ChatGPT · GPT-5.5 · Máximo; Product Owner ratifica.                                                        |
| Restricciones              | `AI_CONTEXT.md` y checklist determinan estado; no adelantar tareas bloqueadas ni habilitar por inferencia. |
| Plantilla base             |                                                                                                            |

```text
PLANIFICA EL SPRINT DE LA EWO:
[identificador y alcance aprobado]

PARA CADA TAREA DEFINE:
- Objetivo mínimo, dependencias, archivos permitidos y exclusiones.
- Criterios de aceptación, pruebas y gate de auditoría.
- Condición de habilitación de la siguiente tarea.

SEPARA IMPLEMENTACIÓN, AUDITORÍA Y CIERRE ADMINISTRATIVO.
NO CAMBIES EL ESTADO ACTUAL: repórtalo solo desde AI_CONTEXT.md/checklist.
```

| Ejemplo | “Propón el desglose de Sprint 4 del worker XML como borrador, sin afirmar que fue aprobado.” |

## 7. Referencias cruzadas

- [Punto de entrada del AI OS](00_AI_START_HERE.md)
- [Contexto del proyecto](01_PROJECT_CONTEXT.md)
- [Modelos y selección de IA](04_AI_MODELS.md)
- [Inventario técnico](19_PROJECT_INVENTORY.md)
- [Grafo de dependencias](20_DEPENDENCY_GRAPH.md)
- [Enciclopedia técnica](21_PROJECT_KNOWLEDGE.md)
- [Roles y protocolo de IA](../../AI_PLAYBOOK.md)
- [Estado operativo vivo](../../AI_CONTEXT.md)
- [Decisiones](../../brain/DECISIONS.md)
- [Preguntas abiertas](../../brain/QUESTIONS.md)
- [Plan y checklist EWO-005](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md)

> Actualiza esta biblioteca cuando cambie el protocolo de roles, la disponibilidad confirmada de modelos, una regla de seguridad o el proceso de EWO. No actualices este archivo para reflejar el estado diario de una tarea.
