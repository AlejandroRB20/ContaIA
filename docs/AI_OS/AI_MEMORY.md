# AI OS — Memoria rápida de ContaIA

| Campo                | Valor                                                               |
| -------------------- | ------------------------------------------------------------------- |
| Versión              | 0.1                                                                 |
| Estado               | Borrador — memoria de incorporación de cinco minutos                |
| Fecha de creación    | 2026-07-31                                                          |
| Propósito            | Permitir retomar el contexto sin sustituir las fuentes de autoridad |
| Estado vivo canónico | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                              |

> Esta memoria es una síntesis fechada. Antes de trabajar, confirma el estado, tarea y siguiente paso en [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y el checklist de la EWO activa.

## 1. Qué es ContaIA

ContaIA es un monorepo para una plataforma SaaS mexicana de contabilidad, fiscalidad y administración empresarial. Es un copiloto: no sustituye el criterio profesional ni puede ejecutar decisiones contables, fiscales, legales o financieras sensibles sin aprobación humana. La visión y el MVP se gobiernan desde [`docs/00_PRODUCT_VISION.md`](../00_PRODUCT_VISION.md) y [`docs/01_PRD.md`](../01_PRD.md).

## 2. Arquitectura y tecnologías

```text
apps/web (Next.js + React)
        ↓ HTTPS /api/v1
apps/api (NestJS)
        ↓
packages/database (Prisma) → PostgreSQL
        ↓
Documents → StorageAdapter → MinIO/S3
Documents → Jobs/BullMQ → Redis
```

- Backend: NestJS, TypeScript, REST, Swagger, guards y DTOs.
- Frontend: Next.js, React, TanStack Query, React Hook Form, Zustand y `@contaia/ui`.
- Datos: PostgreSQL, Prisma, migraciones versionadas y modelos tenant-safe.
- Infraestructura local: Redis, BullMQ, MinIO/S3-compatible y Docker Compose.
- Más detalle: [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md), [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) y [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md).

## 3. Estado actual — confirmar antes de actuar

| Campo                      | Fotografía al 2026-07-31                                                      |
| -------------------------- | ----------------------------------------------------------------------------- |
| EWO activa                 | **EWO-005 — Documents & Fiscal**, Bloque E.                                   |
| Sprints                    | Sprint 1 y Sprint 2 completados; Sprint 3 `IN_PROGRESS`.                      |
| Última tarea `PASSED`      | `E5-S3-T02` — instalación de `fast-xml-parser` `5.10.1`.                      |
| Tarea actual               | `E5-S3-T03` — prevalidaciones de seguridad del Buffer XML, `READY_FOR_AUDIT`. |
| Próximo paso exacto        | Auditoría independiente `READ ONLY` con Codex de `E5-S3-T03`.                 |
| Siguiente tarea secuencial | `E5-S3-T04`, no iniciada y bloqueada hasta el gate correspondiente.           |

Fuente única de verdad: [`AI_CONTEXT.md`](../../AI_CONTEXT.md). Detalle: [`EWO-005_IMPLEMENTATION_CHECKLIST.md`](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md).

## 4. Decisiones, módulos y pendientes

| Área                  | Hecho útil para empezar                                                                                                                             | Fuente                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Decisiones vigentes   | D-007 rige concurrencia y persistencia atómica del agregado CFDI; D-008 es precedente de migración correctiva versionada.                           | [`brain/DECISIONS.md`](../../brain/DECISIONS.md)     |
| Módulos implementados | Autenticación/MFA, organizaciones, empresas, usuarios, RBAC, auditoría interna, documentos, storage, productor de jobs y persistencia interna CFDI. | [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md) |
| Pendientes            | Worker BullMQ, parser/extractor XML integrado, entrada de parser a CFDI, frontend de documentos integrado, IA/RAG de producto y SAT/PAC.            | [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md) |
| Pregunta activa       | Q-001: política de `folioFiscal` duplicado; no rechazar automáticamente mientras no exista decisión.                                                | [`brain/QUESTIONS.md`](../../brain/QUESTIONS.md)     |
| Riesgos activos       | R-005 (política de duplicado) y R-010 (sin outbox post-commit, post-MVP).                                                                           | [`brain/RISKS.md`](../../brain/RISKS.md)             |

Invariantes clave: tenant isolation por Empresa, `create()` para cabecera CFDI, transacción única, rollback completo, y transiciones `updateMany` que exigen `count === 1`. No reutilizar un agregado CFDI preexistente para completar otro.

## 5. IA colaboradora y flujo de trabajo

| Rol         | Perfil recomendado                        | Límite principal                                                                                   |
| ----------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| ChatGPT     | GPT-5.5 · razonamiento Máximo             | Planea y redacta Work Orders; no toca el repositorio ni certifica tareas.                          |
| Claude      | Opus 4.1 · razonamiento Máximo            | Implementa alcance autorizado y realiza cierre administrativo autorizado; no se audita a sí mismo. |
| Codex       | GPT-5.5 High · razonamiento Alto          | Audita independiente `READ ONLY`; no crea/edita archivos ni cierra estado.                         |
| Gemini      | 2.5 Pro · razonamiento Alto               | UX/frontend; no define reglas de negocio ni seguridad final.                                       |
| Antigravity | Modelo disponible, verificar              | Experimentos aislados; no sustituye pruebas versionadas.                                           |
| Gravity     | Modelo disponible con créditos, verificar | Segunda opinión de alto riesgo; no ratifica decisiones.                                            |

Flujo: **ChatGPT planifica → Product Owner autoriza → Claude implementa → Codex audita READ ONLY → Product Owner autoriza cierre → Claude realiza cierre administrativo**. Fuente: [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md). La biblioteca de handoffs está en [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md).

## 6. Cinco reglas para no perderse

1. Lee [`AI_RULES.md`](AI_RULES.md) antes de actuar.
2. No inventes estado, reglas fiscales, resultados de pruebas, modelos o contratos.
3. No modifiques fuera del alcance; preserva cambios preexistentes.
4. No afirmes que el worker XML, RAG o una integración SAT existen: no están implementados en el snapshot.
5. Si una fuente contradice esta memoria, prevalece la fuente canónica enlazada.

## Referencias cruzadas

- [Índice maestro](README.md)
- [Punto de entrada obligatorio](00_AI_START_HERE.md)
- [Reglas permanentes](AI_RULES.md)
- [Inicio rápido por rol](18_QUICK_START_FOR_NEW_AI.md)
- [Contexto de proyecto](01_PROJECT_CONTEXT.md)
- [Inventario](19_PROJECT_INVENTORY.md), [dependencias](20_DEPENDENCY_GRAPH.md) y [enciclopedia](21_PROJECT_KNOWLEDGE.md)
