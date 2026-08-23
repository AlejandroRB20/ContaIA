# AI OS — Contexto del proyecto ContaIA

## Control del documento

| Campo                | Valor                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| Versión              | 0.2                                                                                                  |
| Estado               | Borrador — síntesis de contexto para incorporación de IA                                             |
| Fecha de creación    | 2026-07-31                                                                                           |
| Última actualización | 2026-07-31                                                                                           |
| Propósito            | Explicar el proyecto, sus límites y su evolución verificable sin sustituir documentos especializados |

> Este documento consolida conocimiento que está registrado en la documentación versionada de ContaIA. No reconstruye conversaciones no registradas ni reemplaza las fuentes de autoridad. El estado operativo es una fotografía fechada; la fuente vigente es siempre [`AI_CONTEXT.md`](../../AI_CONTEXT.md).

## 1. Visión y objetivo

ContaIA es una plataforma SaaS mexicana de contabilidad, fiscalidad, administración empresarial e inteligencia artificial. Busca reducir trabajo manual, ordenar documentos, mejorar la confiabilidad de la información financiera y explicar procesos contables y fiscales con fundamento y trazabilidad.

El producto es un copiloto para contadores, despachos, empresas y estudiantes; no sustituye el criterio profesional, no es una autoridad fiscal y no puede ejecutar acciones contables, fiscales, legales o financieras sensibles sin aprobación humana. La visión completa está en [`docs/00_PRODUCT_VISION.md`](../00_PRODUCT_VISION.md) y el alcance vinculante del MVP en [`docs/01_PRD.md`](../01_PRD.md).

## 2. Principios no negociables

| Principio                    | Implicación práctica                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| Confiabilidad y trazabilidad | Todo resultado crítico debe ser verificable y dejar evidencia.                                        |
| Revisión humana              | Ninguna acción sensible se automatiza de extremo a extremo.                                           |
| IA con fundamentos           | La respuesta cita fuente, vigencia y ejercicio aplicable, o declara que no hay fundamento suficiente. |
| Cálculos determinísticos     | La IA no calcula importes fiscales o contables críticos.                                              |
| Aislamiento multiempresa     | Cada dato y operación respeta Empresa, Membresía, rol y permisos.                                     |
| Seguridad y privacidad       | Secretos y datos fiscales se protegen desde el diseño.                                                |
| Modularidad                  | El MVP es un monolito modular; no se adoptan microservicios sin razón operativa concreta.             |
| Honestidad                   | No se inventan fuentes, estados, integraciones ni certeza.                                            |

La formulación normativa vive en [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md), [`docs/04_BUSINESS_RULES.md`](../04_BUSINESS_RULES.md) y [`docs/11_SECURITY_ARCHITECTURE.md`](../11_SECURITY_ARCHITECTURE.md).

## 3. Alcance del producto

El MVP busca validar el ciclo: **cargar → organizar → contabilizar → consultar → entender**. Incluye identidad y MFA, multiempresa, documentos, lectura de CFDI/XML, catálogo de cuentas, pólizas, balanza, estados financieros básicos, trazabilidad y un chat contable-fiscal acotado con fuentes.

Quedan fuera del MVP, entre otros: integración real con PAC o SAT, timbrado, descarga masiva, nómina, inventarios, tesorería, automatización total, auditoría formal, API pública, aplicación móvil y agentes autónomos. Toda propuesta debe verificarse contra el PRD antes de tratarse como alcance aprobado.

## 4. Arquitectura y tecnologías

ContaIA es un monorepo con un **monolito modular**. La interfaz llama a una API REST; la aplicación coordina el dominio y la infraestructura implementa persistencia, almacenamiento, colas y adaptadores externos.

```text
apps/web → apps/api → aplicación y dominio → infraestructura
                                        ├─ PostgreSQL / Prisma
                                        ├─ Redis / BullMQ
                                        └─ MinIO / API S3
```

| Área      | Tecnología y responsabilidad                                                                   |
| --------- | ---------------------------------------------------------------------------------------------- |
| Monorepo  | pnpm workspaces y Turborepo                                                                    |
| Frontend  | Next.js 15, React 19, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod y Zustand |
| Backend   | NestJS 10, TypeScript, REST, Swagger/OpenAPI, `class-validator` y `class-transformer`          |
| Datos     | PostgreSQL 16 local mediante Prisma ORM; migraciones versionadas y esquema como contrato       |
| Asíncrono | Redis e ioredis; BullMQ para Jobs de procesamiento no bloqueante                               |
| Storage   | MinIO local compatible con S3 y adaptador de almacenamiento por inversión de dependencias      |
| Calidad   | ESLint, Prettier, Jest, Vitest, Husky, lint-staged, Commitlint y CI                            |

Las versiones exactas deben consultarse en los manifiestos de paquetes y el lockfile. Arquitectura detallada: [`docs/07_SOFTWARE_ARCHITECTURE.md`](../07_SOFTWARE_ARCHITECTURE.md).

## 5. Módulos y responsabilidades

| Módulo         | Responsabilidad                                                       |
| -------------- | --------------------------------------------------------------------- |
| Identity       | Usuarios, sesiones, autenticación, MFA, Membresías, roles y permisos. |
| Organizations  | Organizaciones, Empresas y Ejercicios; Empresa es el tenant lógico.   |
| Documents      | Carga, metadatos y repositorio de documentos.                         |
| Fiscal         | Validación y extracción estructurada de CFDI/XML.                     |
| Accounting     | Catálogo de cuentas, pólizas, balanza y estados financieros.          |
| AI             | Consultas fundamentadas, sugerencias y control de calidad.            |
| Notifications  | Alertas determinísticas y Casos de Revisión.                          |
| Administration | Soporte interno y configuración controlada.                           |
| Audit          | Trazabilidad inmutable y eventos internos como capacidad transversal. |

Los límites, eventos y dependencias se definen en [`docs/05_SYSTEM_DOMAIN_MODEL.md`](../05_SYSTEM_DOMAIN_MODEL.md), [`docs/06_SYSTEM_WORKFLOWS.md`](../06_SYSTEM_WORKFLOWS.md) y [`docs/07_SOFTWARE_ARCHITECTURE.md`](../07_SOFTWARE_ARCHITECTURE.md).

## 6. Backend, Prisma y PostgreSQL

NestJS expone contratos REST con autenticación, autorización, contexto de Empresa, validación y errores sin detalles sensibles. La capa de aplicación orquesta casos de uso; el dominio contiene reglas determinísticas; infraestructura implementa repositorios y adaptadores.

PostgreSQL es la autoridad de negocio. Prisma modela las entidades y sus migraciones; la multi-tenancy se sostiene con `companyId`, Membresías y restricciones relacionales. Los datos contables y de auditoría no se eliminan físicamente cuando la trazabilidad exige conservación.

Entidades relevantes: Usuario, Organización, Empresa, Membresía, Ejercicio, Documento, CFDI, Cuenta, Póliza, movimientos, Job, trazabilidad y fuentes de conocimiento. El diseño completo está en [`docs/09_DATABASE_DESIGN.md`](../09_DATABASE_DESIGN.md) y el contrato HTTP en [`docs/08_API_DESIGN.md`](../08_API_DESIGN.md).

## 7. Frontend

`apps/web` usa Next.js App Router. El frontend organiza navegación, formularios, estado, permisos, accesibilidad y comunicación con la API; no alberga reglas de negocio ni sustituye las validaciones del backend.

La base funcional incluye autenticación, MFA, selección y gestión de Empresa, contexto de workspace y gestión documental conforme a las EWO cerradas. Los módulos de contabilidad, conciliación y experiencia de IA siguen el avance del MVP. Fuente: [`docs/12_FRONTEND_ARCHITECTURE.md`](../12_FRONTEND_ARCHITECTURE.md) y los informes de EWO.

## 8. Storage, CFDI, SAT y BullMQ

Los archivos viven fuera de PostgreSQL en almacenamiento de objetos. En desarrollo local se usa MinIO; el `StorageAdapter` mantiene compatibilidad con una implementación S3 futura. El navegador carga directamente con URL prefirmada; la API conserva metadatos y controla autorización.

El flujo fiscal es: crear Documento en `PENDING_UPLOAD` → cargar archivo → confirmar carga → validar objeto y encolar Job → procesar XML → persistir resultado o rechazarlo con razón. BullMQ opera sobre Redis para Jobs; el worker de extracción XML se desarrolla por sprints y no debe asumirse terminado fuera de la evidencia vigente.

Un CFDI representa datos extraídos de XML previamente timbrado. ContaIA no timbra, no valida ante el SAT ni simula una integración inexistente. La integración real con PAC, SAT o declaraciones es futura y requiere decisión y autorización explícitas. Fuentes: [plan EWO-005](../engineering/EWO-005_DOCUMENTS_FISCAL_PLAN.md), [Addendum Bloque E](../engineering/EWO-005_BLOCK_E_ARCHITECTURE_ADDENDUM.md) y reglas `BR-DOC-*`, `BR-XML-*`, `BR-CFDI-*`.

## 9. IA y RAG

La IA de producto es distinta de las IA que colaboran en el repositorio. La primera explica, clasifica y propone bajo restricciones; la segunda sigue el protocolo de [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md).

El MVP define cuatro agentes: Contable, Fiscal, CFDI/XML y Supervisor de Calidad y Fuentes. Los agentes consumen contratos autorizados, no escriben directamente datos contables y requieren revisión humana cuando el riesgo o la incertidumbre lo demanden.

RAG usa fuentes curadas, versionadas y con vigencia. La recuperación filtra por autoridad, validación, periodo y Empresa cuando aplique; toda afirmación normativa relevante requiere cita verificable. El sistema debe degradar de forma segura cuando no haya fuente, herramienta o proveedor disponible. La arquitectura de IA y RAG está en [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md); [`docs/29_RAG_ARCHITECTURE.md`](../29_RAG_ARCHITECTURE.md) permanece como marcador.

## 10. EWO, sprints y estado actual

Las Engineering Work Orders son la unidad de entrega: problema y alcance autorizado → implementación acotada → pruebas → auditoría independiente → cierre administrativo. Una tarea no alcanza `PASSED` solo por pruebas locales.

| EWO     | Resultado documentado                                                |
| ------- | -------------------------------------------------------------------- |
| EWO-001 | Fundación: monorepo, calidad, CI y entorno base.                     |
| EWO-002 | Autenticación, autorización, JWT, MFA/TOTP y RBAC base.              |
| EWO-003 | Organizaciones, Empresas, perfil fiscal, domicilio y configuración.  |
| EWO-004 | Usuarios, RBAC y contexto de workspace; cierre de migración inicial. |
| EWO-005 | Documentos y fiscal; Bloque E en ejecución.                          |

**Fotografía al 2026-07-31:** Sprint 1 y Sprint 2 de EWO-005 Bloque E están `COMPLETADO`; Sprint 3 está `IN_PROGRESS`; `E5-S3-T02` cerró `PASSED` y `E5-S3-T03` es la siguiente tarea habilitada. El detalle, cambios posteriores y estado vigente solo se consultan en [`AI_CONTEXT.md`](../../AI_CONTEXT.md) y el [checklist EWO-005](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md).

## 11. Decisiones importantes

| ID            | Decisión                                       | Impacto                                                                            |
| ------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| D-001         | Gestión de colisiones de numeración documental | Evita sobrescribir o renumerar referencias sin control.                            |
| D-002         | Multi-tenancy mediante Membresía               | El usuario no tiene permisos globales de Empresa.                                  |
| D-003         | JWT de acceso y refresh token rotable          | Define sesión; no se adopta Better Auth como mecanismo principal.                  |
| D-004 y D-006 | MFA/TOTP y enrolamiento forzoso                | Protege roles sensibles.                                                           |
| D-005         | Límites de EWO-002                             | Preserva decisiones explícitas de alcance.                                         |
| D-007         | Persistencia atómica del agregado CFDI         | Una transacción, `create()`, transiciones confirmadas y rollback total.            |
| D-008         | Migración correctiva versionada                | Las correcciones de esquema se trazan y no se resuelven con atajos no versionados. |

El análisis, alternativas, ratificación y consecuencias viven exclusivamente en [`brain/DECISIONS.md`](../../brain/DECISIONS.md); el índice rápido está en [`brain/DECISION_INDEX.md`](../../brain/DECISION_INDEX.md).

## 12. Roadmap

| Etapa | Alcance                                            | Estado                                                                |
| ----- | -------------------------------------------------- | --------------------------------------------------------------------- |
| 0     | Documentación y diseño                             | Sustancialmente completa; varios documentos siguen en estado `Draft`. |
| 1     | Prototipo visual                                   | Parcialmente superada por implementación real.                        |
| 2     | MVP funcional                                      | En curso.                                                             |
| 3     | Automatización contable                            | No iniciada.                                                          |
| 4     | Integraciones fiscales                             | No iniciada.                                                          |
| 5     | Gestión empresarial                                | No iniciada.                                                          |
| 6     | Expansión: API, móvil, marketplace e integraciones | No iniciada.                                                          |

El alcance de cada etapa no se presume: el PRD gobierna el MVP y [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md) mantiene el roadmap de facto mientras `docs/03_ROADMAP.md` siga siendo marcador.

## 13. Riesgos, preguntas y próximos pasos

Riesgos permanentes: error fiscal, información normativa desactualizada, alucinaciones, filtración entre Empresas, costos o dependencia de IA, crecimiento prematuro y ausencia de revisión profesional. Se mitigan con fuentes validadas, versionado, controles determinísticos, seguridad, trazabilidad y revisión humana.

En EWO-005 destacan la integridad del agregado CFDI, la no reutilización de `upsert({ update: {} })`, la coherencia `Document`/`Job`, los efectos externos post-commit y la reconciliación PostgreSQL–Redis. La pregunta Q-001 — tratamiento de `folioFiscal` duplicado entre documentos de una misma Empresa — permanece abierta; no debe inventarse una política. Registro oficial: [`brain/QUESTIONS.md`](../../brain/QUESTIONS.md) y [`brain/RISKS.md`](../../brain/RISKS.md).

El siguiente paso operativo es el que indique [`AI_CONTEXT.md`](../../AI_CONTEXT.md). Para la fotografía actual, corresponde preparar y ejecutar el alcance autorizado de `E5-S3-T03` conforme al Addendum, el checklist y las reglas de seguridad XML; ese dato debe verificarse de nuevo antes de actuar.

## 14. Navegación y mantenimiento

| Necesidad                                | Documento responsable                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Estado vivo y siguiente acción           | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                                                         |
| Contexto ejecutivo                       | [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md)                                                 |
| Ubicar una fuente especializada          | [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md)                                                   |
| Reglas de negocio                        | [`docs/04_BUSINESS_RULES.md`](../04_BUSINESS_RULES.md)                                         |
| Arquitectura, API, datos, IA y seguridad | [`docs/07_SOFTWARE_ARCHITECTURE.md`](../07_SOFTWARE_ARCHITECTURE.md) y documentos relacionados |
| EWO y auditorías                         | [`docs/engineering/`](../engineering/)                                                         |
| Roles y protocolo entre IA               | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                                                       |
| Historial                                | [`CHANGELOG.md`](../../CHANGELOG.md)                                                           |

Actualiza este documento solo ante cambios estables de visión, alcance, arquitectura, módulos, decisiones o roadmap. Para cambios de tarea, sprint, auditoría, pregunta o riesgo, actualiza primero su fuente canónica y revisa después si esta síntesis requiere un enlace o una fotografía nueva.
