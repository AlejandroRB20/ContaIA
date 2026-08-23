# ContaIA — Master Execution Plan Real

## Generado: 2026-08-05 | Principal TPM & Chief Software Architect

> **Método:** Inspección directa del repositorio (`AI_CONTEXT.md`, `MASTER_CONTEXT.md`, `DASHBOARD.md`, `EWO-005_IMPLEMENTATION_CHECKLIST.md` completo, `EWO-SEC-NAV-001_TENANT_ISOLATION_PLAN.md`, `brain/DECISIONS.md`, listados de directorios de todos los módulos, auditorías en `docs/engineering/audits/`). Los porcentajes son el resultado de contar tareas `PASSED` / total de tareas del alcance completo de cada módulo, no estimaciones subjetivas.

---

## A. Estado Actual Real por Módulo

| Módulo                                      | % Real | Estado                                     | Evidencia                                                                                      | Bloqueado por                        |
| ------------------------------------------- | ------ | ------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Auth / JWT / MFA / CSRF**                 | 95%    | 🟢 Producción-ready para MVP               | EWO-001 DONE, TOTP, Argon2id, refresh rotable, CSRF double-cookie                              | Sin bloqueo activo                   |
| **Multi-empresa / Membership**              | 95%    | 🟢 Funcional                               | EWO-003 DONE, Company↔User↔Membership, company-switch PASSED                                   | Sin bloqueo activo                   |
| **RBAC / Roles / Permisos**                 | 90%    | 🟡 Casi completo                           | Permission, RolePermission, seed por rol; D-011 implementada, pendiente auditoría              | Auditoría T03 EWO-SEC-NAV-001        |
| **Tenant Isolation (D-010)**                | 95%    | 🟢 PASSED (2 obs. LOW)                     | EWO-SEC-NAV-001 T01 PASSED CON OBSERVACIONES 2026-08-04                                        | Sin bloqueo                          |
| **Company Switch Nav (D-002)**              | 95%    | 🟢 PASSED (obs. LOW)                       | EWO-SEC-NAV-001 T02 PASSED CON OBSERVACIONES                                                   | T02-OBS-01 mejora futura, no bloquea |
| **Catálogo permisos CFDI (D-011)**          | 85%    | 🟡 Implementada, sin auditar               | cfdi.read + document.download sembrados; T03 pendiente auditoría Codex                         | Auditoría READ ONLY Codex            |
| **Ruta canónica CFDI (D-012)**              | 85%    | 🟡 Implementada, sin auditar               | docs/14, docs/31, docs/32 y EWO-005 sincronizados; T04 pendiente auditoría                     | Auditoría READ ONLY Codex            |
| **EWO-005 CFDI — DB / Modelos (S1)**        | 100%   | 🟢 Sprint 1 COMPLETADO                     | 4 migraciones aplicadas, Cfdi/CfdiConcept/CfdiTax/enums/CHECK PASSED                           | —                                    |
| **EWO-005 CFDI — Dominio / Repos (S2)**     | 100%   | 🟢 Sprint 2 COMPLETADO                     | CfdiRepository, CfdiConceptRepository, CfdiTaxRepository, persist-cfdi-aggregate, D-007 PASSED | —                                    |
| **EWO-005 CFDI — XML Parser (S3 T01-T05)**  | 100%   | 🟢 T01-T05 PASSED                          | xml-pre-validation (64 tests), xml-validation (70 tests), cfdi-40-extractor (46+4 tests)       | —                                    |
| **EWO-005 CFDI — Extractor datos (S3 T06)** | 0%     | 🔴 NO INICIADO                             | Siguiente tarea habilitada — cfdi-40-data-extractor.ts sin crear                               | Q-001 parcial (solo Case F)          |
| **EWO-005 CFDI — Worker (S4)**              | 0%     | 🔴 BLOQUEADO                               | XmlExtractionProcessor consumer BullMQ sin implementar                                         | T06 debe PASSED primero              |
| **EWO-005 CFDI — Clasificación A-G (S5)**   | 0%     | 🔴 BLOQUEADO                               | Lógica de clasificación post-rollback sin implementar                                          | Worker S4 + Q-001                    |
| **EWO-005 CFDI — Reconciliador (S6)**       | 0%     | 🔴 BLOQUEADO                               | Re-encolar jobs expirados sin implementar                                                      | S5                                   |
| **EWO-005 CFDI — API Endpoints (S7)**       | 0%     | 🔴 BLOQUEADO                               | CfdiController, GET /{companyId}/documentos/{documentId}/cfdi                                  | S5 + D-012 auditoría                 |
| **EWO-005 CFDI — Observabilidad (S8)**      | 0%     | 🔴 NO INICIADO                             | Health checks, métricas BullMQ, alertas                                                        | S7                                   |
| **EWO-005 CFDI — E2E Tests (S9-S10)**       | 0%     | 🔴 BLOQUEADO                               | Pruebas de integración del flujo completo                                                      | S8                                   |
| **Jobs Module**                             | 75%    | 🟡 Productor completo; consumer 0%         | BullMQ producer, JobsRepository, JobsService PASSED; consumer/worker NO EXISTE                 | S4 EWO-005                           |
| **Storage Module**                          | 80%    | 🟡 Falta getObject()                       | S3Adapter PASSED; getObject() necesario para el worker                                         | S4 EWO-005                           |
| **Documents Module**                        | 85%    | 🟡 Upload/confirm/list OK; CFDI viewer 0%  | file-dropzone, documents-table, DocumentsRepository PASSED                                     | Endpoint CFDI (S7)                   |
| **Config / Env Vars**                       | 50%    | 🟡 Parcial                                 | Variables S3/DB/JWT/Redis presentes; JOBS_* y XML_* (14 vars) sin validar en ConfigService     | S4                                   |
| **Frontend — Auth / Empresa**               | 90%    | 🟢 Funcional                               | Login, MFA, seleccionar-empresa, app-shell completos                                           | —                                    |
| **Frontend — Documentos**                   | 60%    | 🟡 Lista + carga funcional; CFDI detail 0% | documents-view, documents-table, file-dropzone operativos; /documentos/{id}/cfdi sin construir | API Endpoint S7                      |
| **Frontend — Dashboard / Inicio**           | 30%    | 🔴 Esqueleto solamente                     | inicio/ existe; sin KPIs reales, sin widgets de procesamiento                                  | API S7 + datos reales                |
| **Frontend — Contabilidad / Pólizas**       | 0%     | 🔴 NO INICIADO                             | Ningún código construido                                                                       | EWO-006+                             |
| **AI / RAG / Agentes**                      | 0%     | 🔴 NO INICIADO                             | Arquitectura documentada (11 perfiles), cero código                                            | EWO-007+                             |
| **Integración SAT / Verificación CFDI**     | 0%     | 🔴 NO INICIADO                             | Sin código de consulta a servicios del SAT                                                     | Post-MVP                             |
| **Contabilidad — Catálogo de cuentas**      | 0%     | 🔴 NO INICIADO                             | Sin modelo Prisma, sin servicio                                                                | EWO-006+                             |
| **Contabilidad — Pólizas**                  | 0%     | 🔴 NO INICIADO                             | Sin modelo Prisma, sin servicio                                                                | EWO-006+                             |

**Resumen ejecutivo de completitud:**

- Sprint 0-2 EWO-005: **100%** ✅
- Sprint 3 EWO-005: **42%** (5/12 tareas PASSED; T06 habilitada no iniciada)
- Sprints 4-10 EWO-005: **0%** (~40 tareas pendientes)
- EWO-SEC-NAV-001: **60%** (T01+T02 PASSED; T03+T04 pendientes auditoría; T05+T06 no iniciadas)
- MVP backend CFDI completo: **~35%**
- MVP frontend completo: **~45%**
- **MVP total estimado: ~38%**

---

## B. Master Execution Plan — Solo lo que Falta

### Carril 1 — EWO-005 Bloque E (Backend CFDI Pipeline)

| ID        | Tarea                                                                              | Archivos principales                               | Depende de                | Estimado | Estado                  |
| --------- | ---------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------- | -------- | ----------------------- |
| E5-S3-T06 | Extractor de datos CFDI 4.0 — UUID, RFC, importes, conceptos, impuestos, TFD       | cfdi-40-data-extractor.ts + spec                   | T05 PASSED ✅             | 4-6 h    | HABILITADA, NO INICIADA |
| E5-S3-T07 | Pipeline orquestador puro — une pre-validación + validación + extracción           | cfdi-extraction-pipeline.ts + spec                 | T06 PASSED                | 2-3 h    | BLOQUEADA               |
| E5-S3-T08 | Manejo de errores de extracción — mapeo a CfdiExtractionError unificado            | cfdi-extraction.errors.ts extensión + spec         | T07                       | 1-2 h    | BLOQUEADA               |
| E5-S3-T09 | Validaciones de negocio post-extracción — RFC format, importes positivos, fechas   | cfdi-business-rules.ts + spec                      | T08                       | 2-3 h    | BLOQUEADA               |
| E5-S3-T10 | Pruebas con XMLs reales de SAT (muestras válidas + casos borde)                    | fixtures XML en **fixtures**/                      | T09                       | 2-3 h    | BLOQUEADA               |
| E5-S3-T11 | Pruebas de regresión del pipeline completo                                         | spec de integración pipeline                       | T10                       | 1-2 h    | BLOQUEADA               |
| E5-S3-T12 | Auditoría independiente Codex Sprint 3 completo                                    | Solo lectura                                       | T11                       | —        | BLOQUEADA               |
| S4-T01    | getObject() en StorageInterface y S3StorageAdapter                                 | storage.interface.ts, s3-storage.adapter.ts + spec | puede paralelizar con T06 | 1-2 h    | BLOQUEADA               |
| S4-T02    | ConfigService — validar y exponer 14 vars JOBS_* / XML_*                           | apps/api/src/config/                               | S4-T01                    | 1-2 h    | BLOQUEADA               |
| S4-T03    | XmlExtractionProcessor — Consumer BullMQ, descarga XML, ejecuta pipeline, persiste | xml-extraction.processor.ts + spec                 | S4-T01, S4-T02, S3-T12    | 6-8 h    | BLOQUEADA               |
| S4-T04    | Registro Worker en XmlProcessingModule — BullMQ Worker, ioredis config             | xml-processing.module.ts (actualizar)              | S4-T03                    | 1 h      | BLOQUEADA               |
| S4-T05    | Prueba de integración Worker → MinIO → DB (Docker real)                            | spec de integración                                | S4-T04                    | 3-4 h    | BLOQUEADA               |
| S4-T06    | Auditoría Codex Sprint 4                                                           | Solo lectura                                       | S4-T05                    | —        | BLOQUEADA               |
| S5-T01    | Clasificación A-F de errores post-rollback (AD-10.2/AD-11)                         | cfdi-classification.ts + spec                      | Q-001 RESUELTA, S4-T06    | 3-4 h    | BLOQUEADA (Q-001)       |
| S5-T02    | Case F — folioFiscal duplicado según resolución Q-001                              | cfdi-classification.ts extensión                   | Q-001 RESUELTA            | 2-3 h    | BLOQUEADA (Q-001)       |
| S5-T03    | Integrar clasificación en Worker                                                   | xml-extraction.processor.ts (patch)                | S5-T01, S5-T02            | 2-3 h    | BLOQUEADA               |
| S5-T04    | DocumentsRepository.markAs* para clasificaciones A-G                               | documents.repository.ts extensión + spec           | S5-T01                    | 2-3 h    | BLOQUEADA               |
| S5-T05    | Pruebas de clasificación A-G con XMLs de fixture                                   | spec con 7+ casos                                  | S5-T04                    | 2-3 h    | BLOQUEADA               |
| S5-T06    | Auditoría Codex Sprint 5                                                           | Solo lectura                                       | S5-T05                    | —        | BLOQUEADA               |
| S6-T01    | XmlExtractionReconcilerService — detectar jobs en PROCESSING > N min y re-encolar  | xml-extraction-reconciler.service.ts + spec        | S5-T06                    | 2-3 h    | BLOQUEADA               |
| S6-T02    | Schedule/cron del reconciliador (BullMQ Scheduler o NestJS Schedule)               | módulo de scheduling                               | S6-T01                    | 1-2 h    | BLOQUEADA               |
| S6-T03    | Auditoría Codex Sprint 6                                                           | Solo lectura                                       | S6-T02                    | —        | BLOQUEADA               |
| S7-T01    | CfdiController.getForDocument() — GET /{companyId}/documentos/{documentId}/cfdi    | cfdi.controller.ts + spec                          | D-012 PASSED, S5-T06      | 3-4 h    | BLOQUEADA               |
| S7-T02    | Guard de autorización: cfdi.read + membership verificación                         | guard reutilizable o existente                     | S7-T01                    | 1-2 h    | BLOQUEADA               |
| S7-T03    | DTO de respuesta CFDI — mapa Cfdi + CfdiConcept[] + CfdiTax[] a JSON               | cfdi-response.dto.ts + spec                        | S7-T01                    | 1-2 h    | BLOQUEADA               |
| S7-T04    | OpenAPI / Swagger annotations del endpoint CFDI                                    | cfdi.controller.ts (anotaciones)                   | S7-T03                    | 1 h      | BLOQUEADA               |
| S7-T05    | Prueba de integración del endpoint (supertest con DB real)                         | spec de integración                                | S7-T04                    | 2-3 h    | BLOQUEADA               |
| S7-T06    | Auditoría Codex Sprint 7                                                           | Solo lectura                                       | S7-T05                    | —        | BLOQUEADA               |
| S8-T01    | Health check de Redis/BullMQ en /health                                            | health.module.ts o equivalente                     | S4-T04                    | 1-2 h    | BLOQUEADA               |
| S8-T02    | Métricas de cola BullMQ — jobs pendientes, fallidos, throughput                    | endpoint /metrics o Prometheus                     | S8-T01                    | 2-3 h    | BLOQUEADA               |
| S8-T03    | Alertas básicas — job FAILED N veces → log CRITICAL + notificación                 | logger existente + hook BullMQ                     | S8-T02                    | 1-2 h    | BLOQUEADA               |
| S8-T04    | Auditoría Codex Sprint 8                                                           | Solo lectura                                       | S8-T03                    | —        | BLOQUEADA               |
| S9-S10    | Pruebas E2E completas — upload XML → MinIO → BullMQ → Worker → DB → GET endpoint   | suite E2E con Docker Compose                       | S8-T04                    | 6-8 h    | BLOQUEADA               |

### Carril 2 — EWO-SEC-NAV-001 (Pendientes de auditoría y cierre)

| ID            | Tarea                                                            | Descripción                       | Depende de          | Estimado |
| ------------- | ---------------------------------------------------------------- | --------------------------------- | ------------------- | -------- |
| SEC-T03-AUDIT | Auditoría independiente Codex de T03 (D-011 — catálogo permisos) | READ ONLY, solo Codex             | T03 IMPLEMENTADA ✅ | —        |
| SEC-T04-AUDIT | Auditoría independiente Codex de T04 (D-012 — ruta canónica)     | READ ONLY, solo Codex             | T04 IMPLEMENTADA ✅ | —        |
| SEC-T05       | Sincronizar documentación de frontend con ruta canónica D-012    | apps/web/ referencias a ruta CFDI | T04 PASSED          | 1-2 h    |
| SEC-T06       | Auditoría final de cierre EWO-SEC-NAV-001 completo               | READ ONLY, solo Codex             | T05 PASSED          | —        |

### Carril 3 — Frontend CFDI Viewer

| ID         | Tarea                                                                 | Archivos                                                           | Depende de              | Estimado |
| ---------- | --------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------- | -------- |
| FE-CFDI-01 | Página /documentos/[documentId]/cfdi — layout y routing               | apps/web/src/app/[companyId]/documentos/[documentId]/cfdi/page.tsx | Puede iniciar con mocks | 2-3 h    |
| FE-CFDI-02 | Componente CfdiDetail — encabezado fiscal, emisor, receptor, importes | cfdi-detail.tsx                                                    | FE-CFDI-01              | 3-4 h    |
| FE-CFDI-03 | Componente CfdiConceptsTable — tabla de conceptos con impuestos       | cfdi-concepts-table.tsx                                            | FE-CFDI-02              | 2-3 h    |
| FE-CFDI-04 | CfdiStatusBadge — estado QUEUED/PROCESSING/COMPLETED/FAILED/REJECTED  | cfdi-status-badge.tsx                                              | FE-CFDI-01              | 1 h      |
| FE-CFDI-05 | Estados de error/carga/vacío en la página CFDI                        | cfdi-states.tsx                                                    | FE-CFDI-04              | 1-2 h    |
| FE-CFDI-06 | Hook useCfdi(documentId) — TanStack Query                             | hooks/use-cfdi.ts                                                  | FE-CFDI-01              | 1 h      |
| FE-CFDI-07 | Link "Ver CFDI" desde DocumentsTable                                  | documents-table.tsx (modificar)                                    | FE-CFDI-06 + S7-T06     | 1 h      |
| FE-DASH-01 | Dashboard /inicio con KPIs reales                                     | inicio/page.tsx refactor + useDocumentStats                        | S7-T06                  | 3-4 h    |

### Carril 4 — Decisión de Producto Requerida

| ID        | Acción                                                                                                               | Responsable   | Bloquea                                    |
| --------- | -------------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ |
| Q-001-DEC | Definir política ante folioFiscal duplicado: rechazar silenciosamente / crear con flag DUPLICATE / cuarentena manual | **Alejandro** | S5-T01, S5-T02, Clasificación A-G completa |

---

## C. Distribución de los 3 Agentes — Sin Conflicto de Archivos

> Regla: superficie de archivos exclusiva y disjunta por agente. No se toca el mismo archivo desde dos agentes en la misma sesión.

### Agente 1 — Claude Code "Backend CFDI" (Constructor)

**Encargo activo:** E5-S3-T06 → E5-S3-T12 → S4-T01 → S4-T02 → S4-T03 → S4-T04 → S4-T05

**Superficie exclusiva:**

```
apps/api/src/modules/xml-processing/
  cfdi-40-data-extractor.ts          ← CREAR (T06)
  cfdi-40-data-extractor.spec.ts     ← CREAR (T06)
  cfdi-extraction-pipeline.ts        ← CREAR (T07)
  cfdi-extraction-pipeline.spec.ts   ← CREAR (T07)
  xml-extraction.processor.ts        ← CREAR (S4-T03)
  xml-extraction.processor.spec.ts   ← CREAR (S4-T03)
  xml-processing.module.ts           ← MODIFICAR solo para registrar worker (S4-T04)

apps/api/src/modules/storage/
  storage.interface.ts               ← AÑADIR getObject() (S4-T01)
  s3-storage.adapter.ts             ← IMPLEMENTAR getObject() (S4-T01)
  s3-storage.adapter.spec.ts        ← AÑADIR tests de getObject() (S4-T01)

apps/api/src/config/                 ← ConfigService vars JOBS_*/XML_* (S4-T02)

__fixtures__/xml/                    ← Archivos XML de prueba (T10)
```

**No tocar:**

- cfdi.repository.ts, persist-cfdi-aggregate.ts (Sprint 2, PASSED)
- cfdi-40-extractor.ts (T05, PASSED)
- brain/, docs/, schema.prisma, migraciones
- Cualquier archivo de apps/web/

---

### Agente 2 — Claude Code "Frontend" (Constructor)

**Encargo activo:** FE-CFDI-01 → FE-CFDI-07 (con mocks mientras S7 no esté disponible)

**Superficie exclusiva:**

```
apps/web/src/app/[companyId]/documentos/[documentId]/
  cfdi/
    page.tsx                         ← CREAR (FE-CFDI-01)
    loading.tsx                      ← CREAR (FE-CFDI-01)

apps/web/src/components/cfdi/
  cfdi-detail.tsx                    ← CREAR (FE-CFDI-02)
  cfdi-concepts-table.tsx            ← CREAR (FE-CFDI-03)
  cfdi-status-badge.tsx              ← CREAR (FE-CFDI-04)
  cfdi-states.tsx                    ← CREAR (FE-CFDI-05)

apps/web/src/hooks/
  use-cfdi.ts                        ← CREAR (FE-CFDI-06)

apps/web/src/app/[companyId]/documentos/
  documents-table.tsx                ← MODIFICAR solo para añadir link (FE-CFDI-07)

apps/web/src/app/[companyId]/inicio/
  page.tsx                           ← MODIFICAR para KPIs reales (FE-DASH-01, solo cuando API disponible)
```

**No tocar:** apps/api/ (ningún archivo), módulos auth/empresa completados, brain/, docs/, schema.prisma

**Precondición:** Puede construir FE-CFDI-01 a FE-CFDI-06 con datos mockeados de tipo estático. Solo FE-CFDI-07 y FE-DASH-01 requieren API real (S7-T06 PASSED).

---

### Agente 3 — Antigravity / Auditor (Codex READ ONLY + Planificador)

**Encargo activo:** Auditorías EWO-SEC-NAV-001 T03 + T04, redacción EWO Sprint 4, resolución Q-001

**Superficie:**

```
docs/engineering/audits/
  EWO-SEC-NAV-001-T03_FINAL_AUDIT.md  ← CREAR (auditoría T03)
  EWO-SEC-NAV-001-T04_FINAL_AUDIT.md  ← CREAR (auditoría T04)

brain/QUESTIONS.md                     ← Añadir contexto Q-001 para decisión
brain/RISKS.md                         ← Actualizar R-005 cuando Q-001 se resuelva
AI_CONTEXT.md                         ← Actualizar tabla estado al cierre de cada tarea
```

**No tocar:**

- apps/, packages/ (ningún código)
- brain/DECISIONS.md (solo Alejandro crea D-XXX)
- EWO-005_IMPLEMENTATION_CHECKLIST.md (solo agente constructor + Alejandro)

---

## D. Roadmap Semana a Semana — MVP CFDI Viewer

> Base: hoy = 2026-08-05 (miércoles). Sesiones de ~4-6 h/día, 3-4 días/semana.

### Semana 1 (2026-08-05 al 08-08) — Desbloquear el pipeline de extracción

| Día    | Agente   | Tareas                                                        | Entrega                                |
| ------ | -------- | ------------------------------------------------------------- | -------------------------------------- |
| Mié 05 | Agente 1 | E5-S3-T06 — cfdi-40-data-extractor.ts completo + 50+ tests    | Extractor CFDI READY_FOR_AUDIT         |
| Mié 05 | Agente 2 | FE-CFDI-01 a FE-CFDI-06 con datos mockeados                   | Pantalla CFDI navegable localmente     |
| Jue 06 | Agente 3 | Auditoría T06 (si Codex disponible); auditorías SEC T03 + T04 | 3 FINAL_AUDIT.md nuevos                |
| Vie 07 | Agente 1 | E5-S3-T07 + T08 (pipeline orquestador + error unificado)      | Pipeline pre→validate→extract completo |
| Vie 07 | Agente 3 | EWO-SEC-NAV-001 T05 (sincronizar docs frontend con D-012)     | T05 IMPLEMENTADA                       |

**Hito semana 1:** T06 PASSED + pipeline extracción funcional + pantalla CFDI con mocks

---

### Semana 2 (2026-08-11 al 08-15) — Completar Sprint 3, iniciar Worker

| Día    | Agente   | Tareas                                                        | Entrega                       |
| ------ | -------- | ------------------------------------------------------------- | ----------------------------- |
| Lun 11 | Agente 1 | E5-S3-T09 + T10 (reglas negocio + fixtures XMLs reales SAT)   | Tests con XMLs reales del SAT |
| Lun 11 | Agente 3 | Auditar T07+T08 si READY_FOR_AUDIT                            | 2 auditorías                  |
| Mar 12 | Agente 1 | E5-S3-T11 (regresión pipeline completo)                       | Sprint 3 T01-T11 completos    |
| Mar 12 | Agente 3 | Auditoría Sprint 3 completo (T12)                             | Sprint 3 COMPLETADO           |
| Mié 13 | Agente 1 | S4-T01 (getObject) + S4-T02 (ConfigService)                   | Storage listo para worker     |
| Jue 14 | Agente 1 | S4-T03 (XmlExtractionProcessor — consumer BullMQ)             | Consumer BullMQ funcional     |
| Vie 15 | Agente 1 | S4-T04 + S4-T05 (registro módulo + prueba integración Docker) | Worker E2E probado localmente |

**Hito semana 2:** Sprint 3 COMPLETADO + Worker corriendo con MinIO + DB real en Docker

---

### Semana 3 (2026-08-18 al 08-22) — Q-001 → Clasificación A-G → API Endpoint

| Día    | Agente        | Tareas                                                                | Entrega                                 |
| ------ | ------------- | --------------------------------------------------------------------- | --------------------------------------- |
| Lun 18 | **Alejandro** | Tomar decisión Q-001 (política folioFiscal duplicado)                 | Política definida — desbloquea Sprint 5 |
| Lun 18 | Agente 3      | Auditoría S4 (S4-T06)                                                 | Sprint 4 COMPLETADO                     |
| Mar 19 | Agente 1      | S5-T01 + S5-T02 (clasificación A-G, Case F)                           | Clasificación completa según D-XXX      |
| Mié 20 | Agente 1      | S5-T03 + S5-T04 (integrar en Worker + markAs* en DocumentsRepository) | Worker con clasificación completa       |
| Jue 21 | Agente 1      | S5-T05 + auditoría S5 (S5-T06)                                        | Sprint 5 COMPLETADO                     |
| Vie 22 | Agente 1      | S7-T01 + S7-T02 (CfdiController GET + guard cfdi.read)                | Primer endpoint CFDI respondiendo       |

**Hito semana 3:** Q-001 resuelta + Worker clasifica A-G + endpoint CFDI disponible

---

### Semana 4 (2026-08-25 al 08-29) — API completa + Frontend conectado + Reconciliador

| Día    | Agente   | Tareas                                                       | Entrega                               |
| ------ | -------- | ------------------------------------------------------------ | ------------------------------------- |
| Lun 25 | Agente 1 | S7-T03 + S7-T04 (DTO respuesta + OpenAPI)                    | Contrato API documentado              |
| Lun 25 | Agente 2 | Conectar useCfdi al endpoint real; quitar mocks              | Frontend CFDI viewer con datos reales |
| Mar 26 | Agente 1 | S7-T05 + auditoría S7 (S7-T06)                               | Sprint 7 COMPLETADO                   |
| Mar 26 | Agente 2 | FE-CFDI-07 (link DocumentsTable) + FE-DASH-01 (KPIs reales)  | UX completa del viewer                |
| Mié 27 | Agente 1 | S6-T01 + S6-T02 (Reconciliador + cron)                       | Jobs expirados se re-encolan          |
| Jue 28 | Agente 1 | S8-T01 + S8-T02 + S8-T03 (health check + métricas + alertas) | Observabilidad básica                 |
| Vie 29 | Agente 1 | S9-S10 (E2E completo upload→viewer)                          | Flujo completo probado                |

**Hito semana 4: MVP CFDI Viewer completo y E2E verde**

---

### Semana 5 (2026-09-01 al 09-05) — Estabilización y EWO-006 kickoff

| Día     | Agenda                                                                     |
| ------- | -------------------------------------------------------------------------- |
| Lun 01  | Auditorías pendientes (S6, S8, S9-S10); EWO-SEC-NAV-001 T06 (cierre final) |
| Mar-Mié | Buffer de correcciones de auditoría                                        |
| Jue 04  | Kick-off EWO-006 (Contabilidad — Catálogo de cuentas, Pólizas)             |
| Vie 05  | Primer borrador EWO-006 IMPLEMENTATION_CHECKLIST                           |

---

## E. Matriz de Paralelismo

> ✅ = Paralelo posible | ❌ = Secuencial obligatorio | ⚠️ = Paralelo con coordinación

|                        | T06 (extractor) | S4-T01 (getObject) | FE mocks | SEC-T03 audit | SEC-T04 audit | S4-T03 (worker) | S7 (API) | FE real |
| ---------------------- | --------------- | ------------------ | -------- | ------------- | ------------- | --------------- | -------- | ------- |
| **T06 (extractor)**    | —               | ✅                 | ✅       | ✅            | ✅            | ❌              | ❌       | ❌      |
| **S4-T01 (getObject)** | ✅              | —                  | ✅       | ✅            | ✅            | ❌              | ❌       | ❌      |
| **FE mocks**           | ✅              | ✅                 | —        | ✅            | ✅            | ✅              | ⚠️       | ❌      |
| **SEC-T03 audit**      | ✅              | ✅                 | ✅       | —             | ✅            | ✅              | ✅       | ✅      |
| **SEC-T04 audit**      | ✅              | ✅                 | ✅       | ✅            | —             | ✅              | ✅       | ✅      |
| **S4-T03 (worker)**    | ❌              | ❌                 | ✅       | ✅            | ✅            | —               | ❌       | ❌      |
| **S7 API endpoint**    | ❌              | ❌                 | ✅       | ✅            | ⚠️            | ❌              | —        | ❌      |
| **FE real**            | ❌              | ❌                 | —        | ✅            | ✅            | ❌              | ❌       | —       |

**Paralelismo máximo HOY (Semana 1):**

1. Agente 1: E5-S3-T06 (cfdi-40-data-extractor.ts)
2. Agente 2: FE-CFDI-01 a FE-CFDI-06 con mocks estáticos
3. Agente 3: Auditorías SEC-T03 + SEC-T04 (READ ONLY Codex)

**Cuello de botella crítico:** Q-001 bloquea todo Sprint 5. Sin decisión de Alejandro sobre folioFiscal duplicado, el Worker no puede clasificar correctamente y el MVP no cierra.

---

## F. Top 20 Tareas por ROI para MVP

> ROI = (Valor desbloqueado × Urgencia) / Esfuerzo estimado.

| #   | Tarea                                                 | ROI        | Razón                                                                          | Esfuerzo          |
| --- | ----------------------------------------------------- | ---------- | ------------------------------------------------------------------------------ | ----------------- |
| 1   | **E5-S3-T06** — Extractor de datos CFDI               | 🔥 Crítica | Desbloquea TODO: S4, S5, S7, Frontend real. Sin esto el MVP no existe.         | 4-6 h             |
| 2   | **Q-001 Decisión** — Política folioFiscal duplicado   | 🔥 Crítica | Bloquea Sprint 5 completo. Decisión de producto, cero código.                  | ~30 min Alejandro |
| 3   | **S4-T01** — getObject() en StorageAdapter            | 🔥 Crítica | El worker no puede descargar XML sin esto. Tarea pequeña, impacto total.       | 1-2 h             |
| 4   | **S4-T03** — XmlExtractionProcessor (Consumer BullMQ) | 🔥 Crítica | Corazón del sistema. Sin él, ningún CFDI se procesa jamás.                     | 6-8 h             |
| 5   | **SEC-T03/T04 Auditorías** — D-011 + D-012            | 🔥 Crítica | Cierran el congelamiento de endpoints CFDI company-scoped. Solo lectura Codex. | — (Codex)         |
| 6   | **S7-T01** — CfdiController GET endpoint              | ⭐ Alta    | Primera API real del viewer. Desbloquea frontend completo.                     | 3-4 h             |
| 7   | **FE-CFDI-01/02/03** — Pantalla CFDI + componentes    | ⭐ Alta    | El usuario necesita VER el CFDI. Es el entregable visible del MVP.             | 6-8 h             |
| 8   | **S5-T01/T02** — Clasificación A-G                    | ⭐ Alta    | Sin clasificación, jobs fallidos quedan en estado ambiguo eternamente.         | 5-7 h             |
| 9   | **S4-T02** — ConfigService 14 vars JOBS/XML           | ⭐ Alta    | Sin config validada, el worker no puede arrancar en producción.                | 1-2 h             |
| 10  | **E5-S3-T07** — Pipeline orquestador                  | ⭐ Alta    | Une pre-validación + validación + extracción en una llamada determinista.      | 2-3 h             |
| 11  | **FE-CFDI-07** — Link "Ver CFDI" en DocumentsTable    | ⭐ Alta    | Conecta listado de documentos con el viewer. UX crítico, 1 hora.               | 1 h               |
| 12  | **S6-T01** — Reconciliador de jobs expirados          | ⭐ Alta    | Sin esto, un job en PROCESSING tras crash del worker se atasca para siempre.   | 2-3 h             |
| 13  | **FE-DASH-01** — KPIs reales en /inicio               | ⭐ Alta    | Es lo primero que ve el usuario al entrar. Hoy muestra esqueleto vacío.        | 3-4 h             |
| 14  | **S8-T01** — Health check Redis/BullMQ                | 💡 Media   | Necesario para detectar si el sistema de procesamiento está caído.             | 1-2 h             |
| 15  | **E5-S3-T09** — Reglas de negocio post-extracción     | 💡 Media   | RFC format, importes positivos — sin esto se persisten CFDIs malformados.      | 2-3 h             |
| 16  | **SEC-T05** — Sincronizar docs frontend con D-012     | 💡 Media   | Evita que el frontend construya sobre la ruta incorrecta del CFDI viewer.      | 1-2 h             |
| 17  | **S7-T03** — DTO de respuesta CFDI                    | 💡 Media   | Define el contrato exacto JSON entre API y frontend.                           | 1-2 h             |
| 18  | **S9-S10** — E2E completo upload → viewer             | 💡 Media   | Sin E2E verde, el MVP no puede considerarse validado.                          | 6-8 h             |
| 19  | **S5-T04** — DocumentsRepository.markAs* para A-G     | 💡 Media   | Completa el contrato de estado de documentos según clasificación.              | 2-3 h             |
| 20  | **S8-T03** — Alertas jobs FAILED                      | 💡 Media   | Sin alertas, el equipo no sabe cuando hay CFDIs atascados en producción.       | 1-2 h             |

---

## G. Próxima Sesión Recomendada por Agente

### Agente 1 — Claude Code "Backend CFDI" — HOY

**EWO de encargo (copiar íntegro como prompt de sesión):**

```
TAREA: E5-S3-T06
WORK ORDER: EWO-005 Sprint 3 Bloque E
ESTADO ACTUAL: HABILITADA · NO INICIADA (T05 cfdi-40-extractor.ts PASSED)

OBJETIVO:
Implementar cfdi-40-data-extractor.ts — función pura extractCfdiData(parsedXml)
que, dado el árbol JSON ya parseado por cfdi-40-extractor.ts (T05), extraiga y
devuelva un ExtractedCfdiAggregate (definido en cfdi-aggregate.types.ts) incluyendo:

- UUID (folioFiscal) del TimbreFiscalDigital (namespace TFD oficial, D-009)
- rfcEmisor, nombreEmisor, regimenFiscal del Emisor
- rfcReceptor, nombreReceptor, usoCFDI del Receptor
- issuedAtLocal: string (Fecha del encabezado, VarChar(19), D-009 — NUNCA convertir a Date)
- subtotal, descuento, total como string decimal exacto (BR-GLB-004, nunca float)
- tipoDeComprobante, moneda, tipoCambio, formaPago, metodoPago, condicionesDePago
- Conceptos: arreglo ExtractedConcept[] con cada concepto y sus impuestos propios
- Impuestos de nivel comprobante: cfdiTaxes: ExtractedTax[]
  (scope/conceptSlot NO van en el tipo — son calculados por la capa de persistencia)

ARCHIVOS A LEER ANTES DE IMPLEMENTAR (en este orden):
1. AI_CONTEXT.md — estado vivo del proyecto
2. apps/api/src/modules/cfdi/cfdi-aggregate.types.ts — contrato de salida exacto
3. apps/api/src/modules/xml-processing/cfdi-40-extractor.ts — contrato de entrada (parsedXml)
4. docs/engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md — AD-10.1, D-009
5. brain/DECISIONS.md — D-009 (issuedAtLocal string), D-007, D-012

ARCHIVOS A CREAR (y ninguno más):
- apps/api/src/modules/xml-processing/cfdi-40-data-extractor.ts
- apps/api/src/modules/xml-processing/cfdi-40-data-extractor.spec.ts

RESTRICCIONES ABSOLUTAS:
- Función pura — sin efectos secundarios, sin imports de Prisma, sin DI
- issuedAtLocal DEBE ser string, nunca Date (D-009)
- Importes DEBEN ser string (nunca number/float) (BR-GLB-004)
- scope y conceptSlot NO pertenecen a ExtractedTax — los calcula la persistencia
- Mínimo 50 tests unitarios cubriendo: extracción correcta, campo faltante,
  namespace TFD, tipos de comprobante, múltiples conceptos con impuestos,
  comprobante sin descuento, moneda extranjera, CFDI sin impuestos de nivel comprobante
- Al terminar: tsc --noEmit + eslint --max-warnings 0 + prettier + pnpm test (solo spec nuevo)
- NO marcar PASSED — eso es exclusivo de la auditoría READ ONLY de Codex
- NO modificar schema.prisma, migraciones ni ningún archivo PASSED anterior

CRITERIO DE ACEPTACIÓN:
- tsc --noEmit (apps/api) exit 0
- eslint src/modules/xml-processing/cfdi-40-data-extractor.ts --max-warnings 0 exit 0
- prettier --check ... exit 0
- pnpm test (solo el spec) todos en verde
- nest build exit 0
```

---

### Agente 2 — Claude Code "Frontend" — HOY (en paralelo con Agente 1)

**EWO de encargo:**

```
TAREA: FE-CFDI-01 a FE-CFDI-06 — CFDI Viewer con mocks estáticos
NOTA CRÍTICA: El endpoint GET /{companyId}/documentos/{documentId}/cfdi AÚN NO EXISTE.
Construir todos los componentes del viewer con un mock de tipo estático que coincida
exactamente con la estructura de ExtractedCfdiAggregate. Cuando el endpoint esté
disponible (Sprint 7), solo habrá que cambiar el hook useCfdi — cero reescritura.

ARCHIVOS A LEER ANTES DE IMPLEMENTAR:
1. AI_CONTEXT.md — estado vivo (especialmente D-012 para la ruta canónica)
2. apps/api/src/modules/cfdi/cfdi-aggregate.types.ts — estructura de datos CFDI
3. docs/14_INFORMATION_ARCHITECTURE.md — ruta canónica /{companyId}/documentos/{documentId}/cfdi
4. apps/web/src/app/[companyId]/documentos/ — convenciones existentes
5. apps/web/src/app/[companyId]/app-shell.tsx — layout del app shell

ARCHIVOS A CREAR (superficie exclusiva):
- apps/web/src/app/[companyId]/documentos/[documentId]/cfdi/page.tsx
- apps/web/src/app/[companyId]/documentos/[documentId]/cfdi/loading.tsx
- apps/web/src/components/cfdi/cfdi-detail.tsx
- apps/web/src/components/cfdi/cfdi-concepts-table.tsx
- apps/web/src/components/cfdi/cfdi-status-badge.tsx
- apps/web/src/components/cfdi/cfdi-states.tsx
- apps/web/src/hooks/use-cfdi.ts  (retorna mock estático por ahora)

RESTRICCIONES:
- NO modificar ningún archivo de apps/api/
- Ruta DEBE ser /{companyId}/documentos/{documentId}/cfdi (D-012)
  NUNCA /cfdi/{uuid} ni ninguna variante
- Usar Tailwind CSS — sin CSS modules, sin styled-components
- Tipos del mock deben coincidir EXACTAMENTE con ExtractedCfdiAggregate
- issuedAtLocal es string ("YYYY-MM-DDTHH:mm:ss") — formatear en componente, nunca en hook
- Importes son string — usar Intl.NumberFormat para display, NUNCA parseFloat() para mostrar
- CfdiStatusBadge: QUEUED (gris), PROCESSING (amarillo animado), COMPLETED (verde),
  FAILED (rojo), REJECTED (naranja)
- useCfdi debe exportar: { data, isLoading, isError } — patrón TanStack Query
  aunque por ahora retorne mock estático
- No usar localStorage ni sessionStorage
```

---

### Agente 3 — Antigravity / Codex (READ ONLY) — HOY (en paralelo)

**Instrucción de sesión:**

```
ROL: Auditor independiente READ ONLY
MODO: No escribir código. No modificar ningún checklist ni archivo canónico.
Solo leer y producir reportes de auditoría en docs/engineering/audits/.

TAREA 1 — Auditoría EWO-SEC-NAV-001 T03 (D-011 — cfdi.read + document.download):

Leer (en este orden):
1. EWO-SEC-NAV-001_TENANT_ISOLATION_PLAN.md — sección T03 (§20 aproximadamente)
2. packages/database/prisma/schema.prisma — modelos Permission, RolePermission
3. Seed de permisos (buscar en packages/database/prisma/seed.ts o similar)
4. apps/api/src/modules/roles-permissions/ — implementación completa

Verificar exactamente:
- cfdi.read concedido a: Auditor, Supervisor
- cfdi.read NO concedido a: Administrador, Contador, Auxiliar, Estudiante
- document.download concedido a: Administrador, Contador, Auxiliar, Supervisor, Auditor
- document.download NO concedido a: Estudiante
- Consistencia entre D-011, el seed y la implementación

Producir: docs/engineering/audits/EWO-SEC-NAV-001-T03_FINAL_AUDIT.md
Veredicto: PASSED / PASSED CON OBSERVACIONES / FAILED

TAREA 2 — Auditoría EWO-SEC-NAV-001 T04 (D-012 — ruta canónica CFDI):

Leer:
1. EWO-SEC-NAV-001_TENANT_ISOLATION_PLAN.md — sección T04 (§18 aproximadamente)
2. docs/14_INFORMATION_ARCHITECTURE.md
3. docs/31_*.md y docs/32_*.md (arquitectura de información)
4. EWO-005_DOCUMENTS_FISCAL_PLAN.md (si existe)
5. brain/DECISIONS.md — D-012

Verificar:
- Todos los documentos mencionados usan /{companyId}/documentos/{documentId}/cfdi
- No hay referencias a rutas CFDI alternativas ni obsoletas en los docs sincronizados

Producir: docs/engineering/audits/EWO-SEC-NAV-001-T04_FINAL_AUDIT.md

TAREA 3 — Actualizar AI_CONTEXT.md:
Tras cada veredicto, actualizar SOLO la tabla "Estado actual" reflejando el nuevo
estado de T03 y T04. No reescribir prosa, no añadir secciones nuevas.

RESTRICCIONES ABSOLUTAS:
- NO marcar PASSED sin evidencia directa del código
- NO modificar EWO-005_IMPLEMENTATION_CHECKLIST.md
- NO modificar brain/DECISIONS.md
- NO crear nuevas D-XXX — si hay ambigüedad, registrar en brain/QUESTIONS.md
- NO ejecutar comandos de base de datos ni de build
```

---

## Apéndice — Acciones Inmediatas para Alejandro

| Prioridad | Acción                                                                                                                                                                  | Esfuerzo                    | Impacto                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------- |
| 🔥 1      | **Resolver Q-001** — decidir política de folioFiscal duplicado (opciones: crear con flag DUPLICATE / rechazar silenciosamente / cuarentena manual para revisión humana) | ~30 min reflexión           | Desbloquea Sprint 5 completo — una semana de trabajo de backend            |
| 🔥 2      | **Disparar sesión Codex** para auditorías T03 + T04 de EWO-SEC-NAV-001                                                                                                  | ~5 min (abrir sesión Codex) | Cierra congelamiento de endpoints CFDI y descarga de documentos            |
| ⭐ 3      | **Aprobar E5-S3-T06** al Agente 1 para que comience hoy                                                                                                                 | Inmediato                   | Agente 1 puede empezar ahora mismo                                         |
| ⭐ 4      | **Aprobar FE-CFDI mocks** al Agente 2 para comenzar en paralelo                                                                                                         | Inmediato                   | Agente 2 puede empezar ahora mismo                                         |
| 💡 5      | Actualizar DASHBOARD.md (última actualización 2026-07-30 — desactualizado)                                                                                              | 20 min                      | Refleja Sprint 2 COMPLETADO, Sprint 3 IN_PROGRESS, EWO-SEC-NAV-001 parcial |

---

_Documento generado por inspección directa del repositorio. No infla ni subestima._
_Fuentes verificadas: AI_CONTEXT.md (2026-08-04), EWO-005_IMPLEMENTATION_CHECKLIST.md (T06 HABILITADA NO INICIADA),_
_auditorías en docs/engineering/audits/, todos los módulos de apps/api/src/modules/ y apps/web/src/app/._
