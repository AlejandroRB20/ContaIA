# AI OS — Inventario técnico de ContaIA

| Campo                   | Valor                                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Estado                  | Inventario de referencia — snapshot técnico                                                                             |
| Fecha del snapshot      | 2026-07-31                                                                                                              |
| Base revisada           | `feature/frontend-ux-audit` · `95f21c77d836bf2bcb89348e02989c2e4ac743be`                                                |
| Alcance                 | Activos de código, configuración, infraestructura, pruebas y documentación del repositorio                              |
| Exclusiones deliberadas | Contenido de `.git/`, `node_modules/`, `.pnpm-store/`, `.turbo/`, `.next/`, cliente Prisma generado y valores de `.env` |
| Fuente de estado vivo   | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                                                                                  |
| Índice documental       | [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md)                                                                            |

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Árbol del repositorio](#2-árbol-del-repositorio)
3. [Carpetas principales](#3-carpetas-principales)
4. [Módulos backend](#4-módulos-backend)
5. [Módulos frontend](#5-módulos-frontend)
6. [Modelos Prisma](#6-modelos-prisma)
7. [Migraciones](#7-migraciones)
8. [API](#8-api)
9. [Hooks React](#9-hooks-react)
10. [Componentes](#10-componentes)
11. [Workers](#11-workers)
12. [BullMQ](#12-bullmq)
13. [Storage](#13-storage)
14. [Parser XML](#14-parser-xml)
15. [IA y RAG](#15-ia-y-rag)
16. [Documentación](#16-documentación)
17. [EWOs](#17-ewos)
18. [Addendums](#18-addendums)
19. [Sprints](#19-sprints)
20. [Pruebas](#20-pruebas)
21. [Scripts](#21-scripts)
22. [Variables de entorno](#22-variables-de-entorno)
23. [Dependencias externas](#23-dependencias-externas)
24. [Riesgos](#24-riesgos)
25. [Estado por módulo](#25-estado-por-módulo)
26. [Archivos críticos](#26-archivos-críticos)
27. [Archivos obsoletos](#27-archivos-obsoletos)
28. [Deuda técnica](#28-deuda-técnica)
29. [Recomendaciones](#29-recomendaciones)

## 1. Resumen ejecutivo

ContaIA es un monorepo TypeScript para una plataforma SaaS mexicana de contabilidad, fiscalidad y administración empresarial. La implementación integra un backend NestJS, una aplicación Next.js, PostgreSQL con Prisma, Redis/BullMQ y almacenamiento S3-compatible con MinIO para desarrollo local. La fuente de arquitectura y alcance es [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md); este archivo solo inventaría activos verificables y su estado.

Al snapshot, EWO-001 a EWO-004 están cerradas. EWO-005 (documentos y CFDI) tiene sus sprints 1 y 2 cerrados; Sprint 3 está en curso: `E5-S3-T01` y `E5-S3-T02` están aprobadas y `E5-S3-T03` está habilitada, sin iniciar. El estado cambia y debe confirmarse siempre en [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y el [checklist de EWO-005](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md).

El árbol de trabajo no está limpio. Existen cambios modificados y archivos sin seguimiento, incluidos una interfaz local de documentos, un prototipo `demo`, prevalidación XML y este AI OS. Por ello, este inventario separa **implementación versionada**, **activo local no integrado** y **plan/documentación**; no se atribuye como producto terminado ningún activo local sin cierre de EWO, pruebas y revisión.

## 2. Árbol del repositorio

El siguiente es el árbol completo **por activo gestionable y colección homogénea** del snapshot. Las colecciones repetitivas se agrupan con `**` para que el documento sea mantenible; el manifiesto literal se regenera con `rg --files --hidden -g '!.git/**' -g '!node_modules/**' -g '!.pnpm-store/**' -g '!.turbo/**'`. Los directorios excluidos en la tabla de control son artefactos generados o dependencias, no fuente gestionable.

```text
ContaIA/
├── .claude/skills/                                  # local, sin seguimiento
├── .github/                                         # automatización de GitHub
├── .husky/                                          # hooks Git
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── common/                              # guards, decorators, filtros, seguridad
│   │   │   ├── config/                              # ConfigModule y configuración validada
│   │   │   ├── health/                              # health, readiness, version
│   │   │   ├── redis/                               # RedisService
│   │   │   └── modules/
│   │   │       ├── audit/
│   │   │       ├── authentication/
│   │   │       ├── cfdi/
│   │   │       ├── companies/
│   │   │       ├── documents/
│   │   │       ├── jobs/
│   │   │       ├── organizations/
│   │   │       ├── roles-permissions/
│   │   │       ├── storage/
│   │   │       ├── users/
│   │   │       └── xml-processing/                 # módulo; parte local no integrada
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── test/                                    # configuración y pruebas de integración
│   │   └── package.json
│   └── web/
│       ├── public/
│       ├── src/
│       │   ├── app/                                 # rutas App Router
│       │   │   ├── acceso/, crear-empresa/, empresas/, seleccionar-empresa/
│       │   │   ├── configuracion/, no-autorizado/, prohibido/, sesion-expirada/
│       │   │   ├── [companyId]/                     # workspace: inicio y documentos local
│       │   │   └── demo/                            # local, sin seguimiento
│       │   ├── components/
│       │   ├── hooks/
│       │   ├── lib/
│       │   └── store/
│       ├── middleware.ts
│       ├── tailwind.config.ts
│       └── package.json
├── assets/                                          # recursos visuales
├── brain/                                           # decisiones, riesgos, preguntas e ideas
├── database/                                        # activos de base de datos fuera del paquete Prisma
├── docs/
│   ├── .obsidian/
│   ├── AI_OS/                                       # sistema documental para IA
│   ├── engineering/
│   │   ├── EWO-001…EWO-005*.md
│   │   └── audits/E5-S*-*_FINAL_AUDIT.md
│   ├── frontend/                                    # local, sin seguimiento
│   └── 00_PRODUCT_VISION.md … 30_TESTING_STRATEGY.md
├── infrastructure/                                  # infraestructura complementaria
├── knowledge/README.md                              # punto de entrada reservado
├── packages/
│   ├── config/                                      # carga de configuración
│   ├── database/
│   │   ├── prisma/schema.prisma
│   │   ├── prisma/migrations/**/migration.sql
│   │   ├── src/
│   │   └── seed.ts
│   ├── eslint-config/
│   ├── types/
│   ├── typescript-config/
│   ├── ui/
│   └── validation/                                  # esquemas Zod y pruebas
├── prompts/00_MASTER_PROMPT.md … 11_CODE_REVIEWER.md
├── scripts/lint-staged-eslint.mjs
├── tests/                                           # reservado para pruebas transversales
├── .editorconfig, .env, .env.example, .gitignore
├── AI_CONTEXT.md, AI_PLAYBOOK.md, MASTER_CONTEXT.md, PROJECT_INDEX.md
├── CHANGELOG.md, DASHBOARD.md, README.md, CLAUDE.md
├── docker-compose.yml, package.json, pnpm-lock.yaml, pnpm-workspace.yaml
├── tsconfig.json, turbo.json, commitlint.config.cjs
└── test-bullmq.ts, test-prisma.ts                   # locales, sin seguimiento
```

## 3. Carpetas principales

| Carpeta                               | Rol comprobado                                                                 | Estado                                                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `apps/api`                            | API REST y lógica de aplicación NestJS.                                        | Implementada por módulos; ver [§4](#4-módulos-backend).                                          |
| `apps/web`                            | Aplicación web Next.js y cliente de la API.                                    | Implementada parcialmente; ver [§5](#5-módulos-frontend).                                        |
| `packages`                            | Paquetes internos reutilizables: configuración, datos, tipos, UI y validación. | Activos.                                                                                         |
| `docs`                                | Especificaciones, planes, EWOs, auditorías y AI OS.                            | Activos, con superficies de estado que requieren armonización; ver [§16](#16-documentación).     |
| `brain`                               | Registro de decisiones, riesgos, preguntas, ideas y competencia.               | Activo; es complemento de las fuentes de autoridad.                                              |
| `prompts`                             | Prompts por rol para colaboración con IA.                                      | Activo como material de proceso, no código de producto.                                          |
| `assets`                              | Recursos visuales del proyecto.                                                | Presente; sin evaluación funcional en este inventario.                                           |
| `database`, `infrastructure`, `tests` | Directorios presentes para activos transversales.                              | No concentran una implementación de producto equivalente a `packages/database` en este snapshot. |

## 4. Módulos backend

| Módulo              | Responsabilidad verificada                                                                   | Activos principales                                                             | Estado                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `common`            | Autorización, excepciones, correlación, CSRF, tokens, TOTP y utilidades de seguridad.        | `common.module.ts`, guards, filters, middleware, `security/`.                   | Implementado.                                                                         |
| `config`            | Expone configuración validada al backend.                                                    | `config.module.ts`.                                                             | Implementado.                                                                         |
| `health`            | Salud, readiness y versión.                                                                  | `health.controller.ts`, `version.controller.ts`.                                | Implementado.                                                                         |
| `redis`             | Servicio Redis para infraestructura.                                                         | `redis.service.ts`.                                                             | Implementado.                                                                         |
| `authentication`    | Registro, login, sesiones, tokens, MFA, verificación de correo y recuperación de contraseña. | controlador, servicios, repositorios, DTOs.                                     | Implementado.                                                                         |
| `organizations`     | Creación y consulta de organizaciones.                                                       | controlador, servicio y repositorio.                                            | Implementado.                                                                         |
| `companies`         | Empresa, perfil fiscal, domicilio y configuración.                                           | controlador, servicio y repositorio.                                            | Implementado.                                                                         |
| `users`             | Perfil del usuario autenticado.                                                              | controlador, servicio y repositorio.                                            | Implementado.                                                                         |
| `roles-permissions` | Roles, permisos, membresías e invitaciones.                                                  | `roles.controller.ts`, `memberships.controller.ts`.                             | Implementado.                                                                         |
| `audit`             | Persistencia de bitácora de auditoría.                                                       | `audit.service.ts`, `audit.repository.ts`.                                      | Implementado sin controlador público.                                                 |
| `documents`         | Carga, listado, detalle y confirmación de documentos; orquesta storage y jobs.               | `documents.module.ts`, servicio, repositorio, DTOs.                             | Implementado para bloques A–D de EWO-005.                                             |
| `storage`           | Abstracción y adaptadores de object storage.                                                 | `storage.interface.ts`, `s3-storage.adapter.ts`, `disabled-storage.adapter.ts`. | Implementado; ver [§13](#13-storage).                                                 |
| `jobs`              | Registro y publicación idempotente de trabajos de extracción.                                | `jobs.service.ts`, repositorio y adaptadores.                                   | Productor implementado; ver [§12](#12-bullmq).                                        |
| `cfdi`              | Tipos, repositorios y persistencia atómica del agregado CFDI.                                | `persist-cfdi-aggregate.ts`, repositorios CFDI/conceptos/impuestos.             | Implementado para el Bloque E cerrado; no tiene controlador propio.                   |
| `xml-processing`    | Límite modular para validación y extracción de XML.                                          | `xml-processing.module.ts`.                                                     | Módulo vacío versionado; prevalidación local sin integrar. Ver [§14](#14-parser-xml). |

El ensamblaje raíz está en [`apps/api/src/app.module.ts`](../../apps/api/src/app.module.ts). `DocumentsModule` importa `StorageModule` y `JobsModule`; `XmlProcessingModule` no se importa aún en `AppModule`, por lo que no forma parte del grafo ejecutable de la aplicación.

## 5. Módulos frontend

| Área                    | Rutas/activos comprobados                                                                                         | Estado                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Base de aplicación      | `layout.tsx`, `page.tsx`, `error.tsx`, `not-found.tsx`, `globals.css`.                                            | Implementada.                                                                       |
| Acceso                  | Registro, login, cerrar sesión, invitación, verificación de correo y recuperación/restablecimiento de contraseña. | Implementada.                                                                       |
| Empresas                | Crear, listar, seleccionar y editar empresa, perfil fiscal, domicilio y configuración.                            | Implementada.                                                                       |
| Workspace               | `[companyId]/layout.tsx`, `app-shell.tsx`, inicio.                                                                | Implementado; hay cambios locales sin integrar.                                     |
| Documentos              | `[companyId]/documentos/**`, `documents-client.ts`, hooks de documentos/carga.                                    | Local sin seguimiento; no se clasifica como funcionalidad oficial.                  |
| Demo                    | `app/demo/**` con vistas de CFDI, documentos, chat, calculadoras y estados financieros.                           | Local sin seguimiento; prototipo, no evidencia de módulos de negocio implementados. |
| Estado y acceso a datos | TanStack Query, clientes de API y store de sesión Zustand.                                                        | Implementado para las áreas existentes.                                             |

La especificación de experiencia vive en [`docs/12_FRONTEND_ARCHITECTURE.md`](../12_FRONTEND_ARCHITECTURE.md), [`docs/15_UX_FLOWS.md`](../15_UX_FLOWS.md) y [`docs/19_FRONTEND_IMPLEMENTATION_PLAN.md`](../19_FRONTEND_IMPLEMENTATION_PLAN.md).

## 6. Modelos Prisma

Esquema fuente: [`packages/database/prisma/schema.prisma`](../../packages/database/prisma/schema.prisma). Los tipos generados no se inventarían como fuente; se regeneran desde este esquema.

| Dominio                 | Modelos                                                                                | Enums                                              |
| ----------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Sistema                 | `SystemMetadata`                                                                       | —                                                  |
| Identidad               | `User`, `Session`, `PasswordReset`, `EmailVerification`, `MfaRecoveryCode`             | `UserStatus`                                       |
| Organización            | `Organization`, `Company`, `CompanyFiscalProfile`, `CompanyAddress`, `CompanySettings` | `CompanyStatus`                                    |
| Acceso                  | `Role`, `Permission`, `RolePermission`, `Membership`, `Invitation`                     | `MembershipStatus`, `InvitationStatus`, `RoleName` |
| Auditoría               | `AuditLog`                                                                             | —                                                  |
| Documentos              | `Document`                                                                             | `DocumentStatus`, `DocumentFileType`               |
| CFDI                    | `Cfdi`, `CfdiConcept`, `CfdiTax`                                                       | `CfdiTaxScope`, `CfdiTaxType`                      |
| Procesamiento asíncrono | `Job`                                                                                  | `JobStatus`, `JobType`                             |

El agregado CFDI y sus invariantes se describen en [`docs/engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md`](../engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md) y se implementan en [`apps/api/src/modules/cfdi`](../../apps/api/src/modules/cfdi).

## 7. Migraciones

| Directorio                                            | Contenido verificable                                                                        | Referencia                                                                                                                     |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `20260722194307`                                      | Migración inicial: enums y tablas base.                                                      | [`migration.sql`](../../packages/database/prisma/migrations/20260722194307/migration.sql)                                      |
| `20260723214446_ewo_005_documents_fiscal`             | Estructuras de documentos, CFDI y trabajos para EWO-005.                                     | [`migration.sql`](../../packages/database/prisma/migrations/20260723214446_ewo_005_documents_fiscal/migration.sql)             |
| `20260726020913`                                      | Ajustes versionados posteriores del bloque fiscal.                                           | [`migration.sql`](../../packages/database/prisma/migrations/20260726020913/migration.sql)                                      |
| `20260726022147_ewo_005_block_e_cfdi_tax_scope_check` | Restricción SQL manual `cfdi_taxes_scope_concept_check`, no expresable en el esquema Prisma. | [`migration.sql`](../../packages/database/prisma/migrations/20260726022147_ewo_005_block_e_cfdi_tax_scope_check/migration.sql) |

No se infiere que una migración esté aplicada en una base de datos concreta solo por existir en el repositorio. La verificación operacional corresponde al entorno y al procedimiento de [`docs/21_DATABASE_MIGRATION_PLAN.md`](../21_DATABASE_MIGRATION_PLAN.md).

## 8. API

El backend aplica prefijo configurable (`API_GLOBAL_PREFIX`, por defecto `api`), versionado URI y Swagger en `/<prefijo>/docs`; por ello las rutas versionadas siguientes se muestran como `/api/v1/...` con la configuración de ejemplo. Fuente de arranque: [`main.ts`](../../apps/api/src/main.ts).

| Área               | Rutas declaradas                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Operación          | `GET /api/v1/health`, `GET /api/v1/health/readiness`, `GET /api/v1/version`.                                                                                                                                                                                                                                                                                                                                                            |
| Autenticación      | `POST /api/v1/auth/register`, `verify-email`, `verify-email/resend`, `login`, `mfa/verify`, `mfa/recovery-codes/verify`, `mfa/enrollment/setup`, `mfa/enrollment/enable`, `mfa/setup`, `mfa/enable`, `mfa/disable`, `mfa/recovery-codes/regenerate`, `logout`, `logout-all`, `change-password`, `password-reset/request`, `password-reset/confirm`, `session/refresh`; `GET /api/v1/auth/sessions`; `DELETE /api/v1/auth/sessions/:id`. |
| Usuarios           | `GET /api/v1/users/me`, `PATCH /api/v1/users/me`.                                                                                                                                                                                                                                                                                                                                                                                       |
| Organizaciones     | `POST /api/v1/organizations`, `GET /api/v1/organizations/:organizationId`.                                                                                                                                                                                                                                                                                                                                                              |
| Empresas           | `POST                                                                                                                                                                                                                                                                                                                                                                                                                                   | GET /api/v1/companies`, `GET                                                                                                           | PATCH /api/v1/companies/:companyId`, `PATCH /api/v1/companies/:companyId/fiscal-profile`, `/address`, `/settings`. |
| Roles y membresías | `GET /api/v1/roles`, `/permissions`, `/companies/:companyId/my-permissions`, `/invitations/:token`, `/companies/:companyId/memberships`; `POST /api/v1/companies/:companyId/invitations`, `/invitations/:token/accept`, `/invitations/:token/decline`; `PATCH                                                                                                                                                                           | DELETE /api/v1/memberships/:membershipId`.                                                                                             |
| Documentos         | `POST                                                                                                                                                                                                                                                                                                                                                                                                                                   | GET /api/v1/companies/:companyId/documents`, `GET /api/v1/documents/:documentId`, `POST /api/v1/documents/:documentId/confirm-upload`. |

No existe un controlador REST de CFDI, jobs, storage o parser XML en el snapshot. El contrato detallado aprobado debe contrastarse con [`docs/08_API_DESIGN.md`](../08_API_DESIGN.md); el listado anterior es una lectura directa de los controladores, no sustituto del contrato.

## 9. Hooks React

| Grupo                  | Hooks                                                                                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Autenticación y sesión | `use-login`, `use-logout`, `use-register`, `use-session`, `use-password-reset`, `use-change-password`, `use-verify-email`, `use-mfa-enrollment`, `use-mfa-challenge`. |
| Empresas               | `use-companies`, `use-company`, `use-create-company`, `use-update-company`, `use-update-fiscal-profile`, `use-update-address`, `use-update-settings`.                 |
| Acceso                 | `use-invitation`, `use-my-permissions`, `use-has-permission`, `use-update-profile`.                                                                                   |
| Documentos             | `use-documents`, `use-upload-document` — ambos locales sin seguimiento al snapshot.                                                                                   |

Las pruebas unitarias visibles están junto a algunos hooks (`*.test.tsx`). La presencia del archivo no acredita que la suite se haya ejecutado en este inventario; ver [§20](#20-pruebas).

## 10. Componentes

| Ubicación                           | Componentes comprobados                                                     | Estado                                                    |
| ----------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- |
| `apps/web/src/components`           | `auth-shell`, `health-status`.                                              | Versionados.                                              |
| `apps/web/src/app/**`               | Formularios y vistas de acceso, empresas y workspace, cercanos a sus rutas. | Mayormente versionados; `documentos/**` está local.       |
| `packages/ui/src`                   | `button`, `card`, `form-field`, `input`, `cn` y preset Tailwind.            | Paquete UI activo; `button.tsx` tiene modificación local. |
| `apps/web/src/app/demo/_components` | Sidebar, topbar, badges, estados vacíos, gráficas simples y navegación.     | Local sin seguimiento; prototipo.                         |

## 11. Workers

**No hay un worker/processor BullMQ implementado ni registrado en el snapshot.** `JobsModule` declara explícitamente un productor y una cola sin consumidor. `XmlProcessingModule` está versionado como límite NestJS vacío y no está importado por `AppModule`; la documentación del módulo reserva el buffer XML para un worker de Sprint 4.

Los archivos locales `xml-pre-validation.ts`, `xml-pre-validation.errors.ts` y su especificación no cambian este estado: no están seguidos por Git y todavía no se ensamblan en la aplicación. Referencias: [`jobs.module.ts`](../../apps/api/src/modules/jobs/jobs.module.ts), [`xml-processing.module.ts`](../../apps/api/src/modules/xml-processing/xml-processing.module.ts) y [§14](#14-parser-xml).

## 12. BullMQ

| Elemento              | Implementación comprobada                                                                | Estado                                    |
| --------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------- |
| Cola                  | `XML_EXTRACTION_QUEUE_NAME`, registrada mediante `BullModule.registerQueue`.             | Implementada cuando `REDIS_ENABLED=true`. |
| Productor             | `BullMqJobsQueueAdapter` detrás de `JobsQueueAdapter`.                                   | Implementado.                             |
| Alternativa sin Redis | `DisabledJobsQueueAdapter`; el módulo no registra `BullModule` si `REDIS_ENABLED=false`. | Implementado.                             |
| Persistencia          | `JobsRepository` y `JobsService`, vinculados a `Document`.                               | Implementado.                             |
| Consumidor            | `Worker`/`@Processor` para extracción XML.                                               | No implementado.                          |

La configuración reutiliza `REDIS_URL` y crea conexión con `maxRetriesPerRequest: null`. Véanse [§11](#11-workers), [`jobs.module.ts`](../../apps/api/src/modules/jobs/jobs.module.ts) y el plan EWO-005.

## 13. Storage

| Elemento         | Implementación comprobada                                                      | Estado                                      |
| ---------------- | ------------------------------------------------------------------------------ | ------------------------------------------- |
| Contrato         | `StorageAdapter` y token `STORAGE_ADAPTER`.                                    | Implementado.                               |
| Adaptador activo | `S3StorageAdapter` con SDK AWS S3 y URL prefirmada.                            | Implementado cuando `STORAGE_ENABLED=true`. |
| Fallback         | `DisabledStorageAdapter`, devuelve error de dominio cuando está deshabilitado. | Implementado.                               |
| Integración      | `DocumentsService` depende de la abstracción, no del SDK.                      | Implementada.                               |
| Desarrollo local | `docker-compose.yml`: MinIO, `minio-init` idempotente y bucket configurable.   | Implementado como infraestructura local.    |

La infraestructura local no equivale a una configuración de producción. Ver [`storage.module.ts`](../../apps/api/src/modules/storage/storage.module.ts), [`docker-compose.yml`](../../docker-compose.yml) y [`docs/22_INFRASTRUCTURE_IMPLEMENTATION_PLAN.md`](../22_INFRASTRUCTURE_IMPLEMENTATION_PLAN.md).

## 14. Parser XML

`fast-xml-parser` está declarado en `apps/api/package.json` con versión exacta `5.10.1`. La única pieza versionada del dominio es `XmlProcessingModule`, deliberadamente vacío. Los contratos de persistencia anticipan el resultado del parser (`cfdi-aggregate.types.ts`), pero no se encontró servicio de parseo, extractor CFDI ni worker registrado.

| Activo                     | Clasificación                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `xml-processing.module.ts` | Versionado; frontera modular sin providers.                                                         |
| `fast-xml-parser@5.10.1`   | Dependencia instalada/declara para Sprint 3 T02.                                                    |
| `xml-pre-validation*.ts`   | Trabajo local sin seguimiento; no oficial hasta integrar, probar y cerrar la tarea correspondiente. |

El estado de Sprint 3 es autoridad en [`AI_CONTEXT.md`](../../AI_CONTEXT.md); la secuencia técnica está en [`EWO-005_IMPLEMENTATION_CHECKLIST.md`](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md).

## 15. IA y RAG

| Activo                    | Evidencia                                                                                                  | Estado                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Arquitectura de IA        | [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md).                                                  | Diseño/documentación.                                               |
| Arquitectura RAG          | [`docs/29_RAG_ARCHITECTURE.md`](../29_RAG_ARCHITECTURE.md).                                                | Documento marcador en el snapshot; no sustituye una implementación. |
| Agentes MVP               | Contable, Fiscal, CFDI/XML y Supervisor de Calidad/Fuentes, definidos en [`docs/01_PRD.md`](../01_PRD.md). | Alcance de producto documentado.                                    |
| Código de producto IA/RAG | No se encontró módulo NestJS, worker o cliente frontend dedicado.                                          | No implementado/verificable en el snapshot.                         |
| Gobernanza de IA          | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md), [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y este AI OS.             | Activa como proceso documental.                                     |

## 16. Documentación

| Superficie       | Uso                                                                    | Fuente o advertencia                                                                                         |
| ---------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Contexto maestro | Arquitectura, principios, alcance y navegación.                        | [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md).                                                              |
| Estado vivo      | EWO, sprint, tarea y bloqueos actuales.                                | [`AI_CONTEXT.md`](../../AI_CONTEXT.md).                                                                      |
| Índice           | Ubicación de documentos.                                               | [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md).                                                                |
| Historial        | Cambios documentados.                                                  | [`CHANGELOG.md`](../../CHANGELOG.md).                                                                        |
| Guía de estilo   | Reglas de documentación y autoridad.                                   | [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md).                                        |
| Especificaciones | `docs/00_PRODUCT_VISION.md` a `docs/30_TESTING_STRATEGY.md`.           | Existentes; algunos documentos están marcados como borrador o marcador, no como evidencia de implementación. |
| Ingeniería       | Informes EWO, plan/checklist/addendum de EWO-005 y auditorías finales. | [`docs/engineering`](../engineering).                                                                        |
| AI OS            | Navegación para agentes, incluyendo este inventario.                   | [`README.md`](README.md).                                                                                    |

Las superficies de estado no son plenamente coherentes: el README raíz y DASHBOARD contienen afirmaciones históricas que deben contrastarse con `AI_CONTEXT.md`. Ver riesgos [R-02](#24-riesgos).

## 17. EWOs

| EWO     | Alcance                                | Estado documentado                                                                                           |
| ------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| EWO-001 | Foundation: monorepo, CI/CD y calidad. | Cerrada; informe en [`EWO-001_FOUNDATION_REPORT.md`](../engineering/EWO-001_FOUNDATION_REPORT.md).           |
| EWO-002 | Autenticación.                         | Cerrada; informe en [`EWO-002_AUTH_REPORT.md`](../engineering/EWO-002_AUTH_REPORT.md).                       |
| EWO-003 | Organización y empresa.                | Completa funcionalmente; informe en [`EWO-003_COMPANY_REPORT.md`](../engineering/EWO-003_COMPANY_REPORT.md). |
| EWO-004 | Usuario, RBAC y workspace.             | Cerrada; informe en [`EWO-004_USER_RBAC_REPORT.md`](../engineering/EWO-004_USER_RBAC_REPORT.md).             |
| EWO-005 | Documentos y fiscal/CFDI.              | En curso; plan, addendum, checklist y auditorías en [`docs/engineering`](../engineering).                    |

## 18. Addendums

| Documento                                                                                             | Propósito comprobado                                                                         | Estado                                     |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [`EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md`](../engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md) | Precisa la arquitectura del Bloque E de EWO-005, incluido el agregado CFDI y sus decisiones. | Vigente como complemento del plan EWO-005. |

No se detectaron otros archivos de addendum bajo `docs/engineering` en este snapshot. No confundir este documento con los informes de cierre ni con las auditorías.

## 19. Sprints

| Sprint EWO-005 | Estado documentado al snapshot                                                  | Evidencia                                                   |
| -------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Sprint 1       | Completado; tareas T01–T10 aprobadas.                                           | Checklist y auditoría `E5-S1-T10_FINAL_AUDIT.md`.           |
| Sprint 2       | Completado; tareas T01–T10 aprobadas.                                           | Auditorías `E5-S2-T01` a `E5-S2-T10`.                       |
| Sprint 3       | En curso: T01 y T02 aprobadas; T03 habilitada, no iniciada; T04–T12 bloqueadas. | [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y checklist EWO-005. |
| Sprint 4       | Referenciado como etapa del worker XML.                                         | No iniciado/verificable como implementación.                |

La pregunta de negocio `Q-001` sobre el manejo de `folioFiscal` duplicado permanece abierta en [`brain/QUESTIONS.md`](../../brain/QUESTIONS.md); no debe resolverse implícitamente desde el código o el parser.

## 20. Pruebas

| Área                     | Evidencia en el árbol                                                                                                                | Cobertura de inventario                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Backend                  | Especificaciones Jest junto a módulos, DTOs y servicios; se observaron 38 archivos `*.spec.ts` en `apps/api/src`.                    | Existencia comprobada; no se ejecutaron en esta tarea.                   |
| Frontend                 | Pruebas de rutas, hooks, clientes y componentes; se observaron 15 archivos de prueba en `apps/web/src` antes de incluir los locales. | Existencia comprobada; no se ejecutaron en esta tarea.                   |
| Paquetes                 | Pruebas en `packages/validation`, `packages/database` y paquetes asociados.                                                          | Presentes; una prueba de restricciones CFDI está local sin seguimiento.  |
| Integración/manual local | `test-bullmq.ts`, `test-prisma.ts`, `packages/database/test-prisma-upsert.ts`.                                                       | Sin seguimiento; no son evidencia de una suite oficial hasta integrarse. |

Los comandos de calidad están en [§21](#21-scripts). Un inventario no declara pruebas aprobadas: la evidencia histórica de auditorías debe leerse en `docs/engineering/audits/`.

## 21. Scripts

Fuente: [`package.json`](../../package.json).

| Grupo                    | Scripts                                                                         |
| ------------------------ | ------------------------------------------------------------------------------- |
| Desarrollo y compilación | `dev`, `build`, `clean`.                                                        |
| Calidad                  | `lint`, `lint:fix`, `format`, `format:check`, `typecheck`, `check`.             |
| Pruebas                  | `test`, `test:unit`, `test:integration`.                                        |
| Base de datos            | `db:generate`, `db:migrate`, `db:seed`, `db:studio`.                            |
| Infraestructura local    | `docker:up`, `docker:down`, `docker:logs`.                                      |
| Git                      | `prepare` (Husky); `scripts/lint-staged-eslint.mjs` participa en `lint-staged`. |

El workspace exige Node `>=20`, pnpm `>=9` y declara `pnpm@11.15.0`. Turborepo coordina los scripts entre paquetes mediante [`turbo.json`](../../turbo.json).

## 22. Variables de entorno

Las claves se listan sin valores ni secretos. Fuente primaria: [`.env.example`](../../.env.example); validación: [`packages/validation/src/env`](../../packages/validation/src/env).

| Dominio            | Variables                                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aplicación         | `NODE_ENV`, `APP_VERSION`, `WEB_PORT`, `API_PORT`, `API_GLOBAL_PREFIX`, `LOG_LEVEL`.                                                                                                               |
| Cliente y CORS     | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_APP_VERSION`, `CORS_ORIGINS`.                                                                                                                                  |
| Rate limiting      | `RATE_LIMIT_TTL_SECONDS`, `RATE_LIMIT_MAX_REQUESTS`, `AUTH_RATE_LIMIT_TTL_SECONDS`, `AUTH_RATE_LIMIT_MAX_REQUESTS`.                                                                                |
| Sesión y seguridad | `JWT_ACCESS_SECRET`, `JWT_ACCESS_TTL_SECONDS`, `REFRESH_TOKEN_TTL_DAYS`, `SESSION_COOKIE_DOMAIN`, `CSRF_SECRET`.                                                                                   |
| MFA y tokens       | `MFA_ENCRYPTION_KEY`, `MFA_ISSUER_NAME`, `PASSWORD_RESET_TOKEN_TTL_MINUTES`, `EMAIL_VERIFICATION_TOKEN_TTL_HOURS`, `INVITATION_TOKEN_TTL_DAYS`.                                                    |
| PostgreSQL         | `DATABASE_URL`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_PORT`.                                                                                                              |
| Redis              | `REDIS_URL`, `REDIS_ENABLED`, `REDIS_PORT`.                                                                                                                                                        |
| MinIO/Storage      | `MINIO_ROOT_USER`, `MINIO_ROOT_PASSWORD`, `MINIO_PORT`, `MINIO_CONSOLE_PORT`, `STORAGE_ENABLED`, `STORAGE_ENDPOINT`, `STORAGE_PORT`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY`, `STORAGE_BUCKET`. |

`.env` existe y no se expone en este inventario. Las claves requeridas y valores por defecto deben obtenerse de los esquemas Zod, no de este resumen.

## 23. Dependencias externas

| Categoría    | Dependencias verificadas                                                                                     | Uso                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| Plataforma   | Node.js, pnpm, TypeScript, Turborepo.                                                                        | Monorepo y compilación.                       |
| Backend      | NestJS 10, Swagger, `class-validator`, `class-transformer`, Helmet, cookie-parser, Argon2, `otplib`, QRCode. | API, validación y seguridad.                  |
| Datos        | PostgreSQL 16 (Docker), Prisma Client/ORM.                                                                   | Persistencia relacional.                      |
| Cola y cache | Redis 7, ioredis, BullMQ, `@nestjs/bullmq`.                                                                  | Trabajos asíncronos y salud.                  |
| Storage      | MinIO, `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`.                                                | Object storage S3-compatible.                 |
| XML          | `fast-xml-parser@5.10.1`.                                                                                    | Dependencia preparada para procesamiento XML. |
| Frontend     | Next.js, React, React Hook Form, Zod, TanStack Query, Zustand, Tailwind.                                     | UI, formularios, estado y consultas.          |
| Calidad      | ESLint, Prettier, Husky, lint-staged, Commitlint, Jest/Vitest según paquete.                                 | Estándares y pruebas.                         |

Las versiones exactas y licencias deben consultarse en los `package.json` de cada paquete y [`pnpm-lock.yaml`](../../pnpm-lock.yaml). Este inventario no sustituye un SBOM ni una auditoría de dependencias.

## 24. Riesgos

| ID   | Severidad | Ubicación                                               | Problema comprobado                                                                                                    | Impacto                                                                                          | Corrección recomendada                                                                                         |
| ---- | --------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| R-01 | ALTO      | `git status`                                            | Árbol de trabajo con cambios modificados y activos sin seguimiento de alcance mixto.                                   | Puede contaminar pruebas, auditorías o commits y hacer incierto qué código está siendo evaluado. | Separar por worktree o cambios atómicos; clasificar y revisar cada activo antes de integrarlo.                 |
| R-02 | MEDIO     | `README.md`, `DASHBOARD.md`, `AI_CONTEXT.md`            | Existen superficies con estado histórico que no necesariamente reflejan el estado vivo.                                | Incorporación o decisiones basadas en progreso obsoleto.                                         | Establecer `AI_CONTEXT.md` como única lectura de estado y armonizar/remover afirmaciones de estado duplicadas. |
| R-03 | MEDIO     | `CLAUDE.md` y `AI_CONTEXT.md`                           | `CLAUDE.md` se identifica como borrador/no usar para programar, mientras que el contexto lo señala como regla crítica. | Instrucciones contradictorias para IA y colaboradores.                                           | Ratificar su estatus y precedencia o reemplazarlo por una versión aprobada.                                    |
| R-04 | MEDIO     | `apps/api/src/modules/xml-processing`, EWO-005 Sprint 3 | No existe worker ni parser integrado, aunque ya hay cola y contratos de persistencia.                                  | Los documentos pueden quedar en cola sin extracción CFDI.                                        | Completar las tareas autorizadas del Sprint 3 y diseñar/validar el worker antes de habilitar consumo.          |
| R-05 | MEDIO     | `brain/QUESTIONS.md`, repositorio CFDI                  | `Q-001` (política ante `folioFiscal` duplicado) sigue abierta.                                                         | Comportamiento de negocio no definido ante duplicados.                                           | Aprobación explícita de Product Owner y pruebas de la política seleccionada.                                   |
| R-06 | BAJO      | `docs/03`, `docs/26`–`30`, `knowledge/README.md`        | Hay documentos marcadores o borradores que conviven con fuentes detalladas.                                            | Navegación documental ambigua.                                                                   | Dejar redirección clara a la fuente vigente o completar el documento cuando se apruebe su alcance.             |

## 25. Estado por módulo

| Dominio                                                 | Estado                                                    | Criterio de clasificación                                                  |
| ------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| Fundación, calidad e infraestructura base               | Implementado/cerrado.                                     | EWO-001 cerrada y activos presentes.                                       |
| Autenticación, usuarios, organizaciones, empresas, RBAC | Implementado/cerrado.                                     | EWO-002 a EWO-004 cerradas; módulos y rutas presentes.                     |
| Auditoría                                               | Implementado interno.                                     | Servicio/repositorio presentes, sin endpoint público identificado.         |
| Documentos                                              | Implementado para carga, listado, detalle y confirmación. | Bloques A–D conectados a storage y jobs.                                   |
| Storage                                                 | Implementado.                                             | Contrato, adaptadores y pruebas presentes.                                 |
| Jobs/BullMQ productor                                   | Implementado.                                             | Cola y adaptador con fallback presentes.                                   |
| Persistencia CFDI                                       | Implementada para agregado/repositorios.                  | Migraciones, repositorios y persistencia atómica presentes.                |
| Worker y parseo CFDI/XML                                | En desarrollo/no integrado.                               | Sin processor; módulo XML vacío versionado.                                |
| Frontend de documentos                                  | Local no integrado.                                       | Archivos sin seguimiento al snapshot.                                      |
| Demo frontend                                           | Prototipo local.                                          | Directorio sin seguimiento; no enlazar a capacidad productiva.             |
| IA, RAG, contabilidad, conciliación y chat              | Diseño/futuro.                                            | Documentación presente; no se encontró módulo de producto correspondiente. |

## 26. Archivos críticos

| Archivo                                                                                                            | Por qué es crítico                                                   |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md)                                                                     | Contexto, arquitectura y navegación oficial.                         |
| [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                                                                             | Estado operativo vivo.                                               |
| [`apps/api/src/main.ts`](../../apps/api/src/main.ts)                                                               | Bootstrap, seguridad global, prefijo, versionado, Swagger y apagado. |
| [`apps/api/src/app.module.ts`](../../apps/api/src/app.module.ts)                                                   | Grafo raíz de módulos backend.                                       |
| [`packages/database/prisma/schema.prisma`](../../packages/database/prisma/schema.prisma)                           | Fuente del modelo de datos.                                          |
| [`packages/database/prisma/migrations`](../../packages/database/prisma/migrations)                                 | Historial ejecutable de cambios de esquema.                          |
| [`apps/api/src/modules/documents/documents.service.ts`](../../apps/api/src/modules/documents/documents.service.ts) | Orquesta documento, storage y jobs.                                  |
| [`apps/api/src/modules/jobs/jobs.module.ts`](../../apps/api/src/modules/jobs/jobs.module.ts)                       | Registro condicional de BullMQ y frontera productor.                 |
| [`apps/api/src/modules/cfdi/persist-cfdi-aggregate.ts`](../../apps/api/src/modules/cfdi/persist-cfdi-aggregate.ts) | Persistencia atómica del agregado CFDI.                              |
| [`docker-compose.yml`](../../docker-compose.yml)                                                                   | PostgreSQL, Redis, MinIO y bootstrap del bucket local.               |
| [`docs/engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md`](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md)       | Estado detallado, gates y trazabilidad de EWO-005.                   |

## 27. Archivos obsoletos

No se identificó ningún archivo que sea **seguro eliminar** con la evidencia de este inventario. La antigüedad, el estado de borrador o la falta de seguimiento no autorizan su eliminación.

| Activo                                                      | Situación                                                                                      | Tratamiento recomendado                                                         |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `README.md` raíz y `DASHBOARD.md`                           | Contienen estado que puede estar superado por `AI_CONTEXT.md`; no son obsoletos como archivos. | Corregir o convertir sus secciones de estado en referencias a la fuente viva.   |
| `docs/03_ROADMAP.md`, `docs/26`–`30`                        | Marcadores/borradores detectados.                                                              | Mantener con enlace de autoridad o completar bajo cambio documental aprobado.   |
| `knowledge/README.md`                                       | Punto de entrada mínimo/marcador.                                                              | Mantener mientras se define su contenido o rol.                                 |
| `test-bullmq.ts`, `test-prisma.ts`, `test-prisma-upsert.ts` | Locales sin seguimiento; propósito y cobertura no integrados.                                  | Clasificar como pruebas oficiales o retirarlos mediante una decisión explícita. |
| `apps/web/src/app/demo/**`                                  | Prototipo local sin seguimiento.                                                               | Decidir si se integra como demo soportada, se mueve a prototipos o se descarta. |

## 28. Deuda técnica

| ID    | Severidad | Ubicación                  | Deuda/riesgo                                                                         | Impacto                                                                    | Corrección recomendada                                                                           |
| ----- | --------- | -------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| DT-01 | MEDIO     | Gobernanza documental      | Duplicación de estado entre documentos y algunos marcadores sin autoridad explícita. | Mayor costo de mantenimiento y riesgo de decisiones con información vieja. | Aplicar el protocolo de actualización de AI OS y la guía de estilo; una fuente por tipo de dato. |
| DT-02 | MEDIO     | Procesamiento XML          | Cadena de documentos → job → worker → parser → persistencia aún incompleta.          | El flujo fiscal no llega a extracción automática.                          | Implementar por tareas autorizadas, con contrato, límites de seguridad, pruebas y auditoría.     |
| DT-03 | MEDIO     | Árbol de trabajo           | Cambios de frontend, parser y documentación coexisten sin integrar.                  | Dificulta trazabilidad, revisión y reproducibilidad.                       | Preparar cambios pequeños, con pruebas y documentación de alcance.                               |
| DT-04 | BAJO      | Inventario de dependencias | No se observó un SBOM generado como activo del repositorio.                          | Menor trazabilidad de componentes de terceros.                             | Evaluar generación de SBOM en CI cuando el alcance de release lo requiera.                       |

## 29. Recomendaciones

1. Antes de cualquier auditoría o implementación adicional, limpiar o aislar el árbol de trabajo y fijar el commit objetivo.
2. Mantener `AI_CONTEXT.md` como única fuente del estado operativo y actualizar las superficies que hoy lo duplican.
3. No integrar la prevalidación XML ni el frontend de documentos por su sola presencia local: exigir alcance EWO, pruebas, contrato API, revisión de seguridad y actualización documental.
4. Resolver `Q-001` como decisión de negocio antes de diseñar el comportamiento de duplicados de CFDI.
5. Continuar EWO-005 por la siguiente tarea autorizada del Sprint 3; no adelantar worker, parser o RAG fuera de la secuencia aprobada.
6. Al cambiar un activo inventariado, actualizar este documento solo si cambia la estructura, propiedad, criticidad o estado; para el estado diario usar [`AI_CONTEXT.md`](../../AI_CONTEXT.md), no este inventario.

## Referencias cruzadas

- [AI OS — índice maestro](README.md)
- [AI OS — punto de entrada para IA](00_AI_START_HERE.md)
- [AI OS — contexto del proyecto](01_PROJECT_CONTEXT.md)
- [AI OS — modelos y selección de IA](04_AI_MODELS.md)
- [Contexto maestro](../../MASTER_CONTEXT.md)
- [Estado operativo vivo](../../AI_CONTEXT.md)
- [Índice documental](../../PROJECT_INDEX.md)

> Este inventario no duplica el estado vivo ni sustituye los documentos especializados; enlaza únicamente activos presentes en este snapshot.
