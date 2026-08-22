# AI OS — Enciclopedia técnica de ContaIA

| Campo              | Valor                                                                                                             |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Estado             | Referencia técnica del snapshot del repositorio                                                                   |
| Fecha del snapshot | 2026-07-31                                                                                                        |
| Base revisada      | `feature/frontend-ux-audit` · `95f21c77d836bf2bcb89348e02989c2e4ac743be`                                          |
| Alcance            | Módulos ejecutables, paquetes internos, infraestructura, superficies frontend y fuentes de conocimiento presentes |
| Estado vivo        | [`AI_CONTEXT.md`](../../AI_CONTEXT.md) es la única fuente de la tarea y sprint actuales                           |

## Índice

1. [Cómo usar esta enciclopedia](#1-cómo-usar-esta-enciclopedia)
2. [Mapa de categorías](#2-mapa-de-categorías)
3. [Plataforma backend](#3-plataforma-backend)
4. [Módulos de dominio backend](#4-módulos-de-dominio-backend)
5. [Datos y paquetes internos](#5-datos-y-paquetes-internos)
6. [Frontend](#6-frontend)
7. [Infraestructura y automatización](#7-infraestructura-y-automatización)
8. [IA, RAG, SAT y parser XML](#8-ia-rag-sat-y-parser-xml)
9. [Conocimiento, documentación y proceso](#9-conocimiento-documentación-y-proceso)
10. [Matriz de estado](#10-matriz-de-estado)
11. [Riesgos transversales](#11-riesgos-transversales)
12. [Referencias cruzadas](#12-referencias-cruzadas)

## 1. Cómo usar esta enciclopedia

Cada entrada documenta el módulo tal como existe en el árbol. Las etiquetas de estado significan:

| Etiqueta               | Significado                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Implementado**       | Hay código versionado y ensamblado para la responsabilidad indicada. No equivale a prueba ejecutada en esta tarea. |
| **Interno**            | Existe como servicio, repositorio o paquete, pero no expone API o interfaz pública propia.                         |
| **Local sin integrar** | Existe en el árbol de trabajo sin seguimiento de Git; no es capacidad oficial.                                     |
| **Planificado**        | Está definido en documentación o contratos, sin implementación ejecutable encontrada.                              |
| **No aplica**          | El tipo de artefacto no tiene API, modelo, hook o componente por su naturaleza.                                    |

Las rutas API se expresan con el valor por defecto del prefijo: `/api/v1`. La configuración real puede cambiar `API_GLOBAL_PREFIX`. La relación entre módulos está detallada en [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) y el inventario estructural en [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md).

## 2. Mapa de categorías

```mermaid
flowchart TD
    Root["ContaIA"]
    Root --> API["apps/api — NestJS"]
    Root --> WEB["apps/web — Next.js"]
    Root --> PKG["packages — contratos compartidos"]
    Root --> INFRA["Docker, scripts y calidad"]
    Root --> KNOW["docs, brain, prompts y AI OS"]

    API --> DATA["Prisma + PostgreSQL"]
    API --> DOCS["Documents + Storage + Jobs"]
    DOCS -. "futuro" .-> XML["Worker + parser XML"]
    WEB --> API
    PKG --> API
    PKG --> WEB
```

## 3. Plataforma backend

### 3.1 Bootstrap y ensamblaje

| Campo               | Detalle                                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Arrancar la API NestJS y ensamblar los módulos que forman el grafo ejecutable.                                                                                                                                |
| Ubicación           | [`apps/api/src/main.ts`](../../apps/api/src/main.ts), [`apps/api/src/app.module.ts`](../../apps/api/src/app.module.ts).                                                                                       |
| Responsabilidades   | Prefijo/versionado URI, CORS, Helmet, cookies, CSRF, correlación, pipes de validación, filtros, interceptor de respuesta, Swagger y apagado controlado. `AppModule` registra dominios y rate limiting global. |
| Dependencias        | `@contaia/config/server`, NestJS, `CommonModule`, `ConfigModule`, módulos de dominio, `ThrottlerModule`, `EventEmitterModule`.                                                                                |
| APIs                | Swagger en `/<prefijo>/docs`; los controladores registrados determinan la API REST.                                                                                                                           |
| Modelos / DTOs      | No aplica directamente; delega a los módulos de dominio.                                                                                                                                                      |
| Servicios           | No aplica como servicio de dominio; configura providers globales.                                                                                                                                             |
| Hooks / componentes | No aplica.                                                                                                                                                                                                    |
| Pruebas             | No se identificó una prueba dedicada a `main.ts`; la cobertura aparece en módulos y controladores.                                                                                                            |
| Riesgos             | Cambiar el orden de middleware, guards globales, versionado o configuración puede afectar todas las rutas.                                                                                                    |
| Mejora futura       | Mantener el grafo explícito al incorporar el worker XML; no registrar módulos incompletos por anticipación.                                                                                                   |
| Estado              | **Implementado**.                                                                                                                                                                                             |

### 3.2 Configuración

| Campo               | Detalle                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Validar una sola vez la configuración de servidor y exponerla a NestJS.                                                                                       |
| Ubicación           | [`apps/api/src/config/config.module.ts`](../../apps/api/src/config/config.module.ts), [`packages/config/src/server.ts`](../../packages/config/src/server.ts). |
| Responsabilidades   | Publicar `SERVER_CONFIG`; centralizar lectura de `process.env`; rechazar configuración inválida sin revelar secretos.                                         |
| Dependencias        | `@contaia/config`, `@contaia/validation`, Zod.                                                                                                                |
| APIs                | No expone rutas HTTP.                                                                                                                                         |
| Modelos / DTOs      | `ServerConfig` inferido de esquemas Zod.                                                                                                                      |
| Servicios           | Provider `SERVER_CONFIG`.                                                                                                                                     |
| Hooks / componentes | No aplica.                                                                                                                                                    |
| Pruebas             | `packages/config/src/server.test.ts` y pruebas de esquemas en `packages/validation/src/env/*.test.ts`.                                                        |
| Riesgos             | Lectura directa de variables en módulos de dominio rompe el contrato de configuración central.                                                                |
| Mejora futura       | Agregar claves solo mediante esquema, `.env.example` y documentación de entorno en el mismo cambio.                                                           |
| Estado              | **Implementado**.                                                                                                                                             |

### 3.3 CommonModule y seguridad transversal

| Campo               | Detalle                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Ofrecer autorización, contexto de solicitud, seguridad criptográfica, correo de desarrollo y formato uniforme de errores/respuestas.                                              |
| Ubicación           | [`apps/api/src/common`](../../apps/api/src/common), especialmente `common.module.ts`.                                                                                             |
| Responsabilidades   | Guards de autenticación, empresa, rol, permiso y ownership; decoradores; JWT; CSRF; Argon2; cifrado; TOTP; tokens; correlation ID; `AllExceptionsFilter`; `TransformInterceptor`. |
| Dependencias        | `@contaia/config`, `@contaia/database`, JWT NestJS, repositorios de sesión/usuarios/RBAC y `LoggingEmailSender`. Es módulo global.                                                |
| APIs                | No expone controlador propio; protege y transforma las APIs de dominio.                                                                                                           |
| Modelos / DTOs      | Tipos de usuario, rol, membresía y envolturas API compartidas.                                                                                                                    |
| Servicios           | Guards, emisor de correo de logging y utilidades de seguridad.                                                                                                                    |
| Hooks / componentes | No aplica.                                                                                                                                                                        |
| Pruebas             | Especificaciones de decorators, guards, CSRF, Argon2, cifrado, tokens y TOTP.                                                                                                     |
| Riesgos             | Es una superficie crítica: cambios en cookies, CSRF, guards o repositorios globales afectan toda la API.                                                                          |
| Mejora futura       | Mantener los providers globales mínimos y evitar que incorporen lógica de negocio.                                                                                                |
| Estado              | **Implementado**.                                                                                                                                                                 |

### 3.4 Health y Redis

| Campo               | Detalle                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Exponer salud, readiness y versión; comprobar dependencias de datos y cache.                                                            |
| Ubicación           | [`apps/api/src/health`](../../apps/api/src/health), [`apps/api/src/redis/redis.service.ts`](../../apps/api/src/redis/redis.service.ts). |
| Responsabilidades   | `GET /api/v1/health`, `GET /api/v1/health/readiness`, `GET /api/v1/version`; chequeo de base de datos y Redis.                          |
| Dependencias        | `@contaia/database`, `ServerConfig`, ioredis y tipos compartidos.                                                                       |
| APIs                | Health, readiness y version.                                                                                                            |
| Modelos / DTOs      | `health-response.dto.ts`; tipos de health de `@contaia/types`.                                                                          |
| Servicios           | `HealthService`, `RedisService`.                                                                                                        |
| Hooks / componentes | Frontend: `health-status.tsx` consume health; no hook dedicado identificado.                                                            |
| Pruebas             | `health.controller.spec.ts`, `health.service.spec.ts`, `health-status.test.tsx`.                                                        |
| Riesgos             | Un healthcheck impreciso puede ocultar caída de PostgreSQL o Redis.                                                                     |
| Mejora futura       | Definir criterios operativos de liveness/readiness por entorno.                                                                         |
| Estado              | **Implementado**.                                                                                                                       |

## 4. Módulos de dominio backend

### 4.1 Autenticación

| Campo               | Detalle                                                                                                                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Gestionar identidad, credenciales, sesiones, MFA, correo de verificación y recuperación de contraseña.                                                                                                |
| Ubicación           | [`apps/api/src/modules/authentication`](../../apps/api/src/modules/authentication).                                                                                                                   |
| Responsabilidades   | Registro, login, refresh/logout, sesiones, MFA/TOTP, códigos de recuperación, cambio y restablecimiento de contraseña.                                                                                |
| Dependencias        | `CommonModule`, `@contaia/database`, `@contaia/config`, Argon2, JWT, TOTP, QRCode y emisor de correo.                                                                                                 |
| APIs                | `POST /api/v1/auth/register`, login, verify-email, MFA, logout, cambio/restablecimiento de contraseña y refresh; `GET /auth/sessions`; `DELETE /auth/sessions/:id`.                                   |
| Modelos             | `User`, `Session`, `PasswordReset`, `EmailVerification`, `MfaRecoveryCode`; enums `UserStatus`, `RoleName`.                                                                                           |
| DTOs                | `register`, `login`, `mfa`, `verify-email`, `resend-verification`, `change-password`, `password-reset-request` y `password-reset-confirm`.                                                            |
| Servicios           | `AuthService`, `TokenService`, `MfaService`; repositorios de tokens, MFA y sesiones.                                                                                                                  |
| Hooks / componentes | `use-login`, `use-logout`, `use-register`, `use-session`, `use-password-reset`, `use-change-password`, `use-verify-email`, `use-mfa-enrollment`, `use-mfa-challenge`; formularios en `app/acceso/**`. |
| Pruebas             | Especificaciones de `AuthService`, `MfaService`, guards y utilidades transversales.                                                                                                                   |
| Riesgos             | Cambios en cookies, expiración, JWT, MFA o hashes pueden invalidar sesiones y debilitar seguridad.                                                                                                    |
| Mejora futura       | Mantener auditoría y pruebas negativas en cualquier nuevo factor, proveedor de correo o flujo de recuperación.                                                                                        |
| Estado              | **Implementado**.                                                                                                                                                                                     |

### 4.2 Organizaciones, empresas y usuarios

| Campo               | Organizaciones                                               | Empresas                                                                                                                                                              | Usuarios                                                     |
| ------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Propósito           | Agrupar empresas.                                            | Gestionar la Empresa y su perfil fiscal/configuración.                                                                                                                | Gestionar el perfil del usuario autenticado.                 |
| Ubicación           | `apps/api/src/modules/organizations`.                        | `apps/api/src/modules/companies`.                                                                                                                                     | `apps/api/src/modules/users`.                                |
| Responsabilidades   | Crear y consultar organización.                              | CRUD de empresa, perfil fiscal, domicilio y ajustes.                                                                                                                  | Consultar/actualizar perfil propio.                          |
| Dependencias        | Prisma y tipos.                                              | `OrganizationsModule`, Prisma, tipos y RBAC.                                                                                                                          | Prisma, tipos y guards globales.                             |
| APIs                | `POST /organizations`, `GET /organizations/:organizationId`. | `POST                                                                                                                                                                 | GET /companies`; `GET                                        | PATCH /companies/:companyId`; `PATCH` fiscal-profile, address y settings. | `GET | PATCH /users/me`. |
| Modelos             | `Organization`.                                              | `Company`, `CompanyFiscalProfile`, `CompanyAddress`, `CompanySettings`; `CompanyStatus`.                                                                              | `User`; `UserStatus`.                                        |
| DTOs                | `create-organization.dto.ts`.                                | `create-company`, `update-company`, `update-fiscal-profile`, `update-address`, `update-settings`.                                                                     | `update-profile.dto.ts`.                                     |
| Servicios           | `OrganizationsService` + repositorio.                        | `CompaniesService` + repositorio.                                                                                                                                     | `UsersService` + repositorio.                                |
| Hooks / componentes | No hook específico de organización.                          | `use-companies`, `use-company`, `use-create-company`, actualizaciones de empresa/fiscal/domicilio/settings; rutas `crear-empresa`, `empresas`, `seleccionar-empresa`. | `use-update-profile`; página `configuracion/personal`.       |
| Pruebas             | `organizations.service.spec.ts`.                             | `companies.service.spec.ts`; pruebas de lista/selector en web.                                                                                                        | No especificación de servicio de usuario identificada.       |
| Riesgos             | Relaciones organización–empresa inválidas.                   | Fuga tenant, datos fiscales mal asociados o permisos insuficientes.                                                                                                   | Actualización de datos de otro usuario o perfil sin validar. |
| Mejora futura       | Mantener contract tests de API.                              | Validar reglas fiscales solo cuando estén aprobadas.                                                                                                                  | Ampliar pruebas directas del servicio cuando cambie.         |
| Estado              | **Implementado**.                                            | **Implementado**.                                                                                                                                                     | **Implementado**.                                            |

### 4.3 Roles, permisos, membresías e invitaciones

| Campo               | Detalle                                                                                                                                                                          |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Administrar acceso multiempresa basado en roles y permisos.                                                                                                                      |
| Ubicación           | [`apps/api/src/modules/roles-permissions`](../../apps/api/src/modules/roles-permissions).                                                                                        |
| Responsabilidades   | Consultar roles/permisos, invitar, aceptar/rechazar invitaciones, listar/editar/eliminar membresías y exponer permisos del usuario en Empresa.                                   |
| Dependencias        | `CompaniesModule`, `CommonModule`, Prisma y configuración de tokens de invitación.                                                                                               |
| APIs                | `GET /roles`, `/permissions`, `/companies/:companyId/my-permissions`, `/companies/:companyId/memberships`, `/invitations/:token`; `POST` invitaciones/aceptación/rechazo; `PATCH | DELETE /memberships/:membershipId`. |
| Modelos             | `Role`, `Permission`, `RolePermission`, `Membership`, `Invitation`; `RoleName`, `MembershipStatus`, `InvitationStatus`.                                                          |
| DTOs                | `invite-user.dto.ts`, `update-membership-role.dto.ts`.                                                                                                                           |
| Servicios           | `MembershipsService`, `RolesService`; repositorios de roles, membresías e invitaciones.                                                                                          |
| Hooks / componentes | `use-invitation`, `use-my-permissions`, `use-has-permission`; vista de invitación y contexto de empresa.                                                                         |
| Pruebas             | `memberships.service.spec.ts`; pruebas de guards y permisos en `common`.                                                                                                         |
| Riesgos             | Cualquier bypass de `companyId`, rol o membresía puede causar acceso cruzado entre empresas.                                                                                     |
| Mejora futura       | Conservar pruebas negativas tenant-safe al ampliar recursos protegidos.                                                                                                          |
| Estado              | **Implementado**.                                                                                                                                                                |

### 4.4 Auditoría

| Campo               | Detalle                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Persistir eventos de auditoría de dominio.                                                                                        |
| Ubicación           | [`apps/api/src/modules/audit`](../../apps/api/src/modules/audit).                                                                 |
| Responsabilidades   | Encapsular escritura de `AuditLog`; no expone actualización/eliminación pública.                                                  |
| Dependencias        | Prisma.                                                                                                                           |
| APIs                | No se identificó controlador ni endpoint público.                                                                                 |
| Modelos             | `AuditLog`.                                                                                                                       |
| DTOs                | No aplica.                                                                                                                        |
| Servicios           | `AuditService`, `AuditRepository`.                                                                                                |
| Hooks / componentes | No aplica.                                                                                                                        |
| Pruebas             | No se identificaron archivos `*.spec.ts` propios en este módulo.                                                                  |
| Riesgos             | Auditoría incompleta si nuevos flujos omiten su uso; no se debe tratar la ausencia de endpoint como ausencia de registro interno. |
| Mejora futura       | Definir cobertura de eventos por regla de negocio sin exponer datos sensibles innecesariamente.                                   |
| Estado              | **Interno implementado**.                                                                                                         |

### 4.5 Documentos

| Campo               | Detalle                                                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Gestionar metadatos de documentos, autorización, emisión de URL prefirmada, confirmación de carga y creación del job de extracción. |
| Ubicación           | [`apps/api/src/modules/documents`](../../apps/api/src/modules/documents).                                                           |
| Responsabilidades   | Iniciar carga, listar, consultar detalle, verificar objeto contra storage y transicionar el documento para procesamiento.           |
| Dependencias        | `StorageModule`, `JobsModule`, `CommonModule`, Prisma y tipos de documentos.                                                        |
| APIs                | `POST                                                                                                                               | GET /companies/:companyId/documents`, `GET /documents/:documentId`, `POST /documents/:documentId/confirm-upload`. |
| Modelos             | `Document`; `DocumentStatus`, `DocumentFileType`; relación con `Job`, `Company` y usuario/membresía.                                |
| DTOs                | `upload-document`, `list-documents-query`, respuestas de documento/detalle/paginación.                                              |
| Servicios           | `DocumentsService`, `DocumentsAuthorizationService`, `DocumentsRepository`.                                                         |
| Hooks / componentes | Locales sin integrar: `use-documents`, `use-upload-document`, `documents-client`, vistas `app/[companyId]/documentos/**`.           |
| Pruebas             | Specs de controller, service, repository, autorización y query DTO. Hay pruebas frontend locales de documentos.                     |
| Riesgos             | Inconsistencia Document–Storage–Job, carga de objeto inexistente y aislamiento por Empresa.                                         |
| Mejora futura       | Integrar UI solo tras revisión de contrato; completar procesamiento XML por la secuencia autorizada de EWO-005.                     |
| Estado              | **Backend implementado** para carga/confirmación; **frontend local sin integrar**; extracción no implementada.                      |

### 4.6 Jobs y BullMQ

| Campo               | Detalle                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Persistir y publicar trabajos de extracción XML con una frontera de adaptador.                                                        |
| Ubicación           | [`apps/api/src/modules/jobs`](../../apps/api/src/modules/jobs).                                                                       |
| Responsabilidades   | Crear/buscar jobs, transiciones de estado, identificador determinístico y publicación en cola `xml-extraction`.                       |
| Dependencias        | `@contaia/database`, `@contaia/config`, `@nestjs/bullmq`, BullMQ y Redis.                                                             |
| APIs                | No expone controlador HTTP. Recibe control desde `DocumentsService`.                                                                  |
| Modelos             | `Job`; `JobStatus`, `JobType`; relación con `Document` y `Company`.                                                                   |
| DTOs                | No aplica; contrato interno `JobsQueueAdapter`.                                                                                       |
| Servicios           | `JobsService`, `JobsRepository`, `BullMqJobsQueueAdapter`, `DisabledJobsQueueAdapter`.                                                |
| Hooks / componentes | No aplica directamente; la UI local de documentos lo activa a través de la API de documentos.                                         |
| Pruebas             | Specs de adaptadores, módulo, servicio, repositorio y `job-id.util`.                                                                  |
| Riesgos             | Publicación post-commit sin outbox; Redis indisponible; confundir productor con worker.                                               |
| Mejora futura       | Diseñar reconciliación/outbox si el requisito exige publicación resistente a caídas; no agregar consumer fuera del sprint autorizado. |
| Estado              | **Productor implementado**; **worker no implementado**.                                                                               |

### 4.7 Storage

| Campo               | Detalle                                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Abstraer almacenamiento de objetos S3-compatible para no acoplar documentos al SDK o a MinIO.                                   |
| Ubicación           | [`apps/api/src/modules/storage`](../../apps/api/src/modules/storage).                                                           |
| Responsabilidades   | Resolver `STORAGE_ADAPTER`, generar URLs prefirmadas, leer metadatos y fallar de forma controlada si el storage se deshabilita. |
| Dependencias        | `ServerConfig`, `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`; MinIO/S3 como destino.                                   |
| APIs                | No expone controlador HTTP; su capacidad se consume a través de Documents.                                                      |
| Modelos             | No aplica.                                                                                                                      |
| DTOs                | No aplica; define `StorageAdapter`, `PresignedUrl` y metadatos de objeto.                                                       |
| Servicios           | `S3StorageAdapter`, `DisabledStorageAdapter`, fábrica `createStorageAdapter`.                                                   |
| Hooks / componentes | No aplica en backend; navegador usa URL prefirmada desde la UI local de documentos.                                             |
| Pruebas             | Specs de ambos adaptadores y del módulo.                                                                                        |
| Riesgos             | Endpoint/bucket/credenciales incorrectos, CORS y expiración de URL; no debe importarse el SDK desde Documents.                  |
| Mejora futura       | Definir configuración y políticas de producción antes de reemplazar MinIO local.                                                |
| Estado              | **Implementado**.                                                                                                               |

### 4.8 CFDI y persistencia fiscal

| Campo               | Detalle                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Representar y persistir atómicamente el agregado CFDI, conceptos e impuestos.                                                                |
| Ubicación           | [`apps/api/src/modules/cfdi`](../../apps/api/src/modules/cfdi).                                                                              |
| Responsabilidades   | Tipar agregado de entrada, crear/consultar CFDI, conceptos e impuestos, validar invariantes y persistir mediante transacción Prisma.         |
| Dependencias        | `@contaia/database`, Prisma y las reglas de EWO-005 Bloque E.                                                                                |
| APIs                | No expone controlador REST en el snapshot.                                                                                                   |
| Modelos             | `Cfdi`, `CfdiConcept`, `CfdiTax`; `CfdiTaxScope`, `CfdiTaxType`; relación con `Document` y `Company`.                                        |
| DTOs                | No hay DTO HTTP; `cfdi-aggregate.types.ts` es contrato interno de parser–persistencia.                                                       |
| Servicios           | `PersistCfdiAggregateService`; repositorios de CFDI, conceptos e impuestos; errores de dominio.                                              |
| Hooks / componentes | No aplica; las vistas CFDI existentes están en `app/demo/**` local y no representan un módulo integrado.                                     |
| Pruebas             | Specs de los tres repositorios, errores y persistencia del agregado.                                                                         |
| Riesgos             | Violación de invariantes, duplicados con política `Q-001` abierta, aislamiento tenant y persistencia parcial.                                |
| Mejora futura       | Conectar solo desde un worker autorizado, clasificar `folioFiscal` duplicado mediante decisión de negocio y mantener pruebas de invariantes. |
| Estado              | **Persistencia interna implementada**; extracción/entrada de parser aún no implementada.                                                     |

### 4.9 Procesamiento XML

| Campo               | Detalle                                                                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Reservar la frontera para validar y extraer XML CFDI.                                                                                                               |
| Ubicación           | [`apps/api/src/modules/xml-processing`](../../apps/api/src/modules/xml-processing).                                                                                 |
| Responsabilidades   | El módulo versionado no declara imports, providers ni exports; la responsabilidad futura es validación/extracción sin mezclar Prisma, BullMQ, storage o documentos. |
| Dependencias        | NestJS. `fast-xml-parser@5.10.1` está declarado en API, pero no se usa desde código versionado de este módulo.                                                      |
| APIs                | No aplica.                                                                                                                                                          |
| Modelos             | No aplica directamente; la salida futura deberá respetar el contrato CFDI.                                                                                          |
| DTOs                | No aplica; contrato previsto: `cfdi-aggregate.types.ts`.                                                                                                            |
| Servicios           | No hay servicio versionado. `xml-pre-validation.ts` y relacionados son activos locales sin integrar.                                                                |
| Hooks / componentes | No aplica.                                                                                                                                                          |
| Pruebas             | Existe prueba local de prevalidación; no evidencia un módulo integrado.                                                                                             |
| Riesgos             | Confundir instalación de parser o archivos locales con flujo seguro de XML; contenido no confiable requiere límites y validación.                                   |
| Mejora futura       | Continuar T03+ de Sprint 3 solo con contrato, controles de seguridad, pruebas negativas y auditoría.                                                                |
| Estado              | **Módulo vacío versionado**; **prevalidación local sin integrar**.                                                                                                  |

## 5. Datos y paquetes internos

### 5.1 `@contaia/database`

| Campo               | Detalle                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Ser la única puerta de Prisma para la aplicación y concentrar esquema, migraciones, cliente, health y seed.          |
| Ubicación           | [`packages/database`](../../packages/database).                                                                      |
| Responsabilidades   | Exportar cliente Prisma, tipos, `checkDatabaseConnection`, esquema y migraciones.                                    |
| Dependencias        | `@prisma/client`, Prisma CLI de desarrollo, PostgreSQL, Argon2 para seed.                                            |
| APIs                | API de paquete: exports de `client`, `health`, `prisma-types`. No expone HTTP.                                       |
| Modelos             | `SystemMetadata`, identidad, organización, RBAC, auditoría, documentos, CFDI y jobs. Fuente: `prisma/schema.prisma`. |
| DTOs                | No aplica; exporta tipos Prisma.                                                                                     |
| Servicios           | Cliente Prisma y helper de health.                                                                                   |
| Hooks / componentes | No aplica; no debe consumirse desde navegador.                                                                       |
| Pruebas             | Health de integración; prueba local de constraints CFDI y script local de upsert no integrados.                      |
| Riesgos             | Desalineación esquema–migración–cliente; migraciones no aplicadas; acceso tenant incorrecto.                         |
| Mejora futura       | Mantener validación de migración y restricciones de tenant en cambios de modelo.                                     |
| Estado              | **Implementado**.                                                                                                    |

### 5.2 Catálogo de modelos de datos

| Dominio      | Modelos                                                                                | Enums                                              | Uso principal                      |
| ------------ | -------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------- |
| Sistema      | `SystemMetadata`                                                                       | —                                                  | Metadatos internos.                |
| Identidad    | `User`, `Session`, `PasswordReset`, `EmailVerification`, `MfaRecoveryCode`             | `UserStatus`                                       | Autenticación y seguridad.         |
| Organización | `Organization`, `Company`, `CompanyFiscalProfile`, `CompanyAddress`, `CompanySettings` | `CompanyStatus`                                    | Multiempresa.                      |
| RBAC         | `Role`, `Permission`, `RolePermission`, `Membership`, `Invitation`                     | `RoleName`, `MembershipStatus`, `InvitationStatus` | Acceso y colaboración.             |
| Auditoría    | `AuditLog`                                                                             | —                                                  | Trazabilidad.                      |
| Documentos   | `Document`                                                                             | `DocumentStatus`, `DocumentFileType`               | Carga y ciclo de vida de archivos. |
| CFDI         | `Cfdi`, `CfdiConcept`, `CfdiTax`                                                       | `CfdiTaxScope`, `CfdiTaxType`                      | Agregado fiscal persistido.        |
| Jobs         | `Job`                                                                                  | `JobStatus`, `JobType`                             | Procesamiento asíncrono.           |

### 5.3 Configuración, validación, tipos y UI

| Módulo                   | Propósito y ubicación                                                                                                        | Dependencias                               | APIs / modelos / DTOs                                                      | Servicios / hooks / componentes                                | Pruebas                                      | Riesgos y futuro                                                     | Estado                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------- |
| `@contaia/config`        | Carga segura de entorno en [`packages/config`](../../packages/config).                                                       | `@contaia/validation`, Zod.                | Exports `loadServerConfig`, `loadClientConfig`, tipos de configuración.    | No servicios Nest ni componentes.                              | `server.test.ts`.                            | No filtrar secretos al cliente; agregar configuraciones por esquema. | **Implementado**.                                              |
| `@contaia/validation`    | Esquemas Zod de entorno en [`packages/validation`](../../packages/validation).                                               | Zod.                                       | Esquemas shared, server, database, redis, storage, observability y client. | No hooks/componentes.                                          | Tests de shared/redis.                       | Cambios de variables sin esquema rompen contrato de entorno.         | **Implementado**.                                              |
| `@contaia/types`         | Contratos TypeScript en [`packages/types`](../../packages/types).                                                            | Sin runtime externo directo.               | Tipos de auth, empresas, health y envelopes API.                           | Consumido por API y web.                                       | No archivos de prueba propios identificados. | Tipos compartidos pueden divergir de DTOs runtime.                   | **Implementado**.                                              |
| `@contaia/ui`            | Componentes base en [`packages/ui`](../../packages/ui).                                                                      | React, `clsx`, `tailwind-merge`, Tailwind. | No modelos/DTOs.                                                           | `Button`, `Card`, `FormField`, `Input`, `cn`, preset Tailwind. | No pruebas propias identificadas.            | Cambio de API de componente afecta múltiples rutas.                  | **Implementado**; `button.tsx` tiene cambio local en snapshot. |
| Configuración de calidad | [`packages/eslint-config`](../../packages/eslint-config) y [`packages/typescript-config`](../../packages/typescript-config). | ESLint/TypeScript.                         | Presets de lint/tsconfig, sin HTTP.                                        | No aplica.                                                     | Validado indirectamente por scripts.         | Reglas incompatibles pueden frenar CI.                               | **Implementado**.                                              |

## 6. Frontend

### 6.1 Núcleo de aplicación y cliente HTTP

| Campo               | Detalle                                                                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Proveer shell Next.js, middleware, caché de datos y cliente HTTP autenticado.                                                                            |
| Ubicación           | [`apps/web/src/app`](../../apps/web/src/app), [`apps/web/src/lib`](../../apps/web/src/lib), [`apps/web/src/store`](../../apps/web/src/store).            |
| Responsabilidades   | `RootLayout`, manejo de errores/404, `QueryProvider`, middleware de navegación, base URL de API, cookies/sesión, cabecera CSRF y estado de sesión local. |
| Dependencias        | Next.js, React, TanStack Query, `@contaia/config/client`, `@contaia/types`, Zustand.                                                                     |
| APIs                | Cliente para `/api/v1`; `apiRequest` usa cookies HttpOnly con `credentials: include` y CSRF para métodos mutantes.                                       |
| Modelos / DTOs      | Tipos compartidos de API, auth, companies y health.                                                                                                      |
| Servicios           | Clientes `api-client`, `auth-client`, `companies-client`; `http.ts`, `env.ts`, `safe-navigation.ts`; store `use-session-store`.                          |
| Hooks / componentes | `QueryProvider`, `AuthShell`, `HealthStatus`; hooks consumen estos clientes.                                                                             |
| Pruebas             | `page.test.tsx`, `health-status.test.tsx` y pruebas de clientes/hook donde aplican.                                                                      |
| Riesgos             | URL pública o CSRF mal configurados bloquean toda comunicación autenticada; persistir secretos en bundle cliente sería una violación.                    |
| Mejora futura       | Mantener el contrato HTTP central, no crear clientes que repliquen base URL/seguridad sin reutilizarlo.                                                  |
| Estado              | **Implementado**.                                                                                                                                        |

### 6.2 Acceso y perfil

| Campo               | Detalle                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Presentar los flujos de autenticación y perfil personal al usuario.                                                               |
| Ubicación           | [`apps/web/src/app/acceso`](../../apps/web/src/app/acceso), `app/configuracion/personal`.                                         |
| Responsabilidades   | Login, registro, verificación de correo, invitación, recuperación/restablecimiento de contraseña, cierre de sesión y perfil.      |
| Dependencias        | Clientes auth, React Query, React Hook Form, UI compartida, Next navigation.                                                      |
| APIs                | Consume endpoints `/api/v1/auth/**`, `/api/v1/users/me` e invitaciones.                                                           |
| Modelos / DTOs      | Tipos auth y `UpdateProfileInput` de paquete compartido.                                                                          |
| Servicios           | `auth-client.ts`; no servicios Nest en frontend.                                                                                  |
| Hooks / componentes | Hooks de auth y formularios/vistas: `login-form`, `register-form`, `verify-email-view`, `reset-password-form`, `invitation-view`. |
| Pruebas             | Pruebas de hooks seleccionados, componentes y navegación según archivo correspondiente.                                           |
| Riesgos             | Un redirect, cookie o invalidación de sesión incorrectos producen acceso aparente sin sesión válida.                              |
| Mejora futura       | Preservar accesibilidad y no duplicar reglas sensibles de backend en UI.                                                          |
| Estado              | **Implementado**.                                                                                                                 |

### 6.3 Empresas y workspace

| Campo               | Detalle                                                                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Administrar empresas y proveer el contexto de trabajo por `companyId`.                                                                                |
| Ubicación           | [`apps/web/src/app/crear-empresa`](../../apps/web/src/app/crear-empresa), `empresas`, `seleccionar-empresa`, `[companyId]`, `configuracion/personal`. |
| Responsabilidades   | Crear/listar/seleccionar/editar Empresa, perfil fiscal, domicilio, configuración y shell del workspace.                                               |
| Dependencias        | Clientes de empresas, React Query, React Hook Form, `@contaia/ui`, `@contaia/types`, Next navigation.                                                 |
| APIs                | Consume `/api/v1/companies/**`, permisos y perfil según vista.                                                                                        |
| Modelos / DTOs      | `CompanyDetail`, entradas de actualización y tipos de Empresa compartidos.                                                                            |
| Servicios           | `companies-client.ts`; no servicio backend dentro de web.                                                                                             |
| Hooks / componentes | Hooks de empresas; `companies-list`, `company-detail`, secciones general/fiscal/domicilio/settings, `company-selector`, `app-shell`.                  |
| Pruebas             | `companies-list.test.tsx`, `company-selector.test.tsx`, prueba de layout workspace; hay cambios locales en shell/inicio.                              |
| Riesgos             | Perder `companyId` o la invalidación de caché puede mostrar contexto incorrecto; la autorización sigue siendo responsabilidad backend.                |
| Mejora futura       | Mantener pruebas de navegación y permisos por Empresa al añadir rutas.                                                                                |
| Estado              | **Implementado** con modificaciones locales no integradas en algunas vistas.                                                                          |

### 6.4 Documentos frontend local

| Campo               | Detalle                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Propósito           | Mostrar listado y permitir carga directa de archivos usando una URL prefirmada.                                                      |
| Ubicación           | `apps/web/src/app/[companyId]/documentos/**`, `src/hooks/use-documents.ts`, `use-upload-document.ts`, `src/lib/documents-client.ts`. |
| Responsabilidades   | Solicitar inicio de carga, hacer PUT binario directo al storage, confirmar la carga y refrescar listado.                             |
| Dependencias        | React Query, cliente HTTP, endpoints Documents, URL prefirmada S3/MinIO y `@contaia/ui`.                                             |
| APIs                | `POST                                                                                                                                | GET /companies/:companyId/documents`, `GET /documents/:documentId`, `POST /documents/:documentId/confirm-upload`; PUT directo a URL prefirmada. |
| Modelos / DTOs      | Tipos espejo locales de `DocumentStatus`, `DocumentFileType`, detalle, paginación e inicio de carga; no importa Prisma en cliente.   |
| Servicios           | `documents-client.ts`; no servicio Nest del lado web.                                                                                |
| Hooks / componentes | `use-documents`, `use-upload-document`; `documents-view`, `documents-table`, `file-dropzone`.                                        |
| Pruebas             | `documents-view.test.tsx`, `use-upload-document.test.tsx`, `documents-client.test.ts`.                                               |
| Riesgos             | Activos sin seguimiento; CORS/TTL de URL, divergencia de tipos espejo y ausencia de integración auditada.                            |
| Mejora futura       | Integrar como cambio atómico tras validar contrato, permisos, CORS, accesibilidad y estado del worker.                               |
| Estado              | **Local sin integrar**.                                                                                                              |

### 6.5 Demo local

| Campo               | Detalle                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Propósito           | Prototipar pantallas de inicio, CFDI, documentos, chat ContaIA, calculadoras, estados financieros y configuración. |
| Ubicación           | [`apps/web/src/app/demo`](../../apps/web/src/app/demo).                                                            |
| Responsabilidades   | Navegación y vistas visuales de demostración; incluye componentes internos y tipos de demo.                        |
| Dependencias        | Next.js, React, `@contaia/ui`; contexto de sesión/toast local.                                                     |
| APIs                | No se verificó consumo de una API productiva desde estas vistas.                                                   |
| Modelos / DTOs      | Tipos locales de demo; no deben confundirse con contratos `@contaia/types`.                                        |
| Servicios           | Contextos locales de sesión/toast.                                                                                 |
| Hooks / componentes | Sidebar, topbar, badges, cards, navegación móvil, gráficos simples y vistas por ruta.                              |
| Pruebas             | No se identificaron pruebas dedicadas de demo.                                                                     |
| Riesgos             | Presentar pantallas no conectadas como capacidades implementadas; duplicar modelos de negocio.                     |
| Mejora futura       | Decidir formalmente si es prototipo, entorno demo soportado o activo a descartar.                                  |
| Estado              | **Local sin integrar**.                                                                                            |

## 7. Infraestructura y automatización

### 7.1 Servicios locales

| Campo               | Detalle                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Proveer dependencias locales reproducibles para desarrollo.                                                                   |
| Ubicación           | [`docker-compose.yml`](../../docker-compose.yml).                                                                             |
| Responsabilidades   | Arrancar PostgreSQL 16, Redis 7, MinIO y `minio-init`; conservar volúmenes y crear bucket de documentos de forma idempotente. |
| Dependencias        | Docker Compose, variables de `.env.example`, imágenes PostgreSQL/Redis/MinIO.                                                 |
| APIs                | PostgreSQL, Redis y S3-compatible expuestos localmente; no son rutas HTTP de ContaIA.                                         |
| Modelos / DTOs      | No aplica.                                                                                                                    |
| Servicios           | Servicios Docker `postgres`, `redis`, `minio`, `minio-init`.                                                                  |
| Hooks / componentes | No aplica.                                                                                                                    |
| Pruebas             | No se ejecutó Compose en esta tarea.                                                                                          |
| Riesgos             | Secretos o puertos locales mal configurados; MinIO local no es validación de producción.                                      |
| Mejora futura       | Definir infraestructura de producción separada con credenciales, redes, observabilidad y backups.                             |
| Estado              | **Implementado para desarrollo local**.                                                                                       |

### 7.2 Calidad, CI y scripts

| Campo               | Detalle                                                                                                                                                   |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propósito           | Estandarizar desarrollo, compilación, lint, formato, pruebas, Prisma y Docker.                                                                            |
| Ubicación           | [`package.json`](../../package.json), `turbo.json`, `.husky/`, [`scripts/lint-staged-eslint.mjs`](../../scripts/lint-staged-eslint.mjs), `.github/`.      |
| Responsabilidades   | Scripts `dev`, `build`, `lint`, `typecheck`, `test`, `test:integration`, `check`, comandos de base de datos y Docker; hooks Husky/lint-staged/Commitlint. |
| Dependencias        | pnpm, Node >=20, Turborepo, TypeScript, ESLint, Prettier, Jest/Vitest y Docker.                                                                           |
| APIs                | No aplica.                                                                                                                                                |
| Modelos / DTOs      | No aplica.                                                                                                                                                |
| Servicios           | No aplica.                                                                                                                                                |
| Hooks / componentes | Hooks Git; no hooks React.                                                                                                                                |
| Pruebas             | Orquesta las suites por paquete; este documento no declara suites ejecutadas.                                                                             |
| Riesgos             | Comandos globales o versión de Prisma distinta a la del workspace producen resultados no reproducibles.                                                   |
| Mejora futura       | Mantener gates de CI alineados con los scripts raíz y el lockfile.                                                                                        |
| Estado              | **Implementado**.                                                                                                                                         |

## 8. IA, RAG, SAT y parser XML

### 8.1 IA y RAG de producto

| Campo               | Detalle                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Propósito           | Explicar, clasificar y proponer con fuentes controladas en las áreas contable, fiscal, CFDI/XML y calidad.                           |
| Ubicación           | Diseño en [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md) y [`docs/29_RAG_ARCHITECTURE.md`](../29_RAG_ARCHITECTURE.md).     |
| Responsabilidades   | Diseño de agentes y recuperación de fuentes; no se localizó módulo NestJS, proveedor, worker o cliente de IA ejecutable.             |
| Dependencias        | Fuentes curadas, reglas de negocio, seguridad, proveedores que aún no están integrados.                                              |
| APIs                | No existen rutas de IA verificadas.                                                                                                  |
| Modelos / DTOs      | No existen modelos/DTOs de producto IA verificados.                                                                                  |
| Servicios           | No hay servicio de IA/RAG en código.                                                                                                 |
| Hooks / componentes | El chat `app/demo/(app)/contaia` es local visual, no un cliente de IA productivo.                                                    |
| Pruebas             | No se identificaron pruebas de IA/RAG.                                                                                               |
| Riesgos             | Atribuir autoridad fiscal a un asistente o prometer RAG inexistente.                                                                 |
| Mejora futura       | Diseñar proveedores, contratos, control de fuentes, evaluación, privacidad, observabilidad y aprobación humana antes de implementar. |
| Estado              | **Planificado/documentado**.                                                                                                         |

### 8.2 SAT, PAC y CFDI externo

| Campo               | Detalle                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Propósito           | Límite fiscal externo del producto.                                                                                                        |
| Ubicación           | Reglas y diseño en documentación fiscal; no se halló módulo de integración.                                                                |
| Responsabilidades   | ContaIA recibe y procesa CFDI; no timbra, no consulta SAT, no usa PAC ni presenta declaraciones en el snapshot.                            |
| Dependencias        | No existe SDK, cliente HTTP, token o servicio SAT/PAC versionado.                                                                          |
| APIs                | No hay endpoint de integración SAT/PAC.                                                                                                    |
| Modelos / DTOs      | `Cfdi` y relacionados representan datos internos extraídos, no una conexión SAT.                                                           |
| Servicios           | No aplica.                                                                                                                                 |
| Hooks / componentes | Demo CFDI local no acredita integración externa.                                                                                           |
| Pruebas             | No se identificaron pruebas de SAT/PAC.                                                                                                    |
| Riesgos             | Declarar validación, timbrado o cumplimiento con SAT sin integración formal.                                                               |
| Mejora futura       | Requerir decisión de producto, revisión legal/fiscal, contrato de proveedor, seguridad y pruebas de integración antes de declarar soporte. |
| Estado              | **No implementado**.                                                                                                                       |

## 9. Conocimiento, documentación y proceso

| Módulo/documento     | Propósito y ubicación                                                                                                      | Dependencias                                              | APIs / modelos / DTOs | Servicios / hooks / componentes | Pruebas                                        | Riesgos y futuro                                                          | Estado                          |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------- | ------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------- |
| Contexto maestro     | [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md). Contexto, principios, navegación y arquitectura ejecutiva.                 | PRD, decisiones, índices y planes.                        | No aplica.            | No aplica.                      | Auditoría documental histórica.                | No contiene estado vivo; enlazar en vez de duplicar.                      | **Vigente**.                    |
| Estado vivo          | [`AI_CONTEXT.md`](../../AI_CONTEXT.md). EWO, sprint, tarea y bloqueos actuales.                                            | Checklist de EWO activa y auditorías.                     | No aplica.            | No aplica.                      | Validación documental por proceso.             | Es la única fuente de estado operativo.                                   | **Vigente**.                    |
| Índices y decisiones | [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md), `brain/DECISION_INDEX.md`, `brain/DECISIONS.md`, `QUESTIONS.md`, `RISKS.md`. | Fuentes especializadas y EWO.                             | No aplica.            | No aplica.                      | Auditorías de Knowledge Platform.              | No usar índices como fuente de decisión ni cerrar `Q-001` implícitamente. | **Vigente**.                    |
| Ingeniería EWO       | [`docs/engineering`](../engineering). Informes EWO-001..004 y plan/addendum/checklist/auditorías EWO-005.                  | Código, pruebas, decisiones, estado vivo.                 | No aplica.            | No aplica.                      | Auditorías finales por tarea.                  | La evidencia histórica no sustituye el estado del código actual.          | **Vigente**.                    |
| AI OS                | [`docs/AI_OS`](.). Incorporación, contexto, modelos IA, inventario, dependencias y esta enciclopedia.                      | Fuentes de autoridad de raíz y documentos especializados. | No aplica.            | No aplica.                      | Validación de enlaces/formato de cada archivo. | No duplicar requisitos, decisiones ni estado vivo.                        | **En construcción controlada**. |
| Prompts de rol       | [`prompts`](../../prompts). Plantillas para roles de producto/arquitectura/ingeniería.                                     | AI Playbook y documentación fuente.                       | No aplica.            | No aplica.                      | No se identificaron tests.                     | Un prompt no reemplaza el alcance aprobado.                               | **Activo como proceso**.        |

## 10. Matriz de estado

| Categoría       | Implementado                                                                                                                        | Interno                                   | Local sin integrar                                  | Planificado/no implementado                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| Backend         | Bootstrap, config, common, health, auth, org, companies, users, RBAC, audit, documents, jobs productor, storage, repositorios CFDI. | Audit, jobs y CFDI no exponen API propia. | Prevalidación XML.                                  | Worker XML, extractor/parser integrado, APIs CFDI.                  |
| Datos           | Prisma, modelos, migraciones y cliente.                                                                                             | Health y seed.                            | Prueba de constraints CFDI y scripts exploratorios. | Nuevos modelos de contabilidad/conciliación.                        |
| Frontend        | Acceso, perfil, empresas, shell, clientes HTTP y caché.                                                                             | Store de sesión y librerías.              | Documentos y demo.                                  | UI productiva de CFDI, chat IA, estados financieros y calculadoras. |
| Infraestructura | Docker local, scripts, calidad.                                                                                                     | —                                         | Scripts `test-bullmq.ts`, `test-prisma.ts`.         | Infraestructura de producción.                                      |
| IA/SAT          | Gobierno y documentación.                                                                                                           | —                                         | Chat visual demo.                                   | Proveedor IA/RAG, integración SAT/PAC.                              |

## 11. Riesgos transversales

| Severidad | Ubicación         | Problema                                                                     | Impacto                                             | Corrección recomendada                                                      |
| --------- | ----------------- | ---------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- |
| ALTO      | Árbol de trabajo  | Coexisten cambios modificados y módulos locales de documentos/demo/XML.      | Revisión o commit puede mezclar código no validado. | Aislar cambios, revisar alcance, probar y cerrar por EWO antes de integrar. |
| ALTO      | Jobs → worker XML | La cola tiene productor pero no consumidor registrado.                       | Documentos confirmados pueden permanecer en espera. | No prometer extracción; implementar secuencialmente el worker autorizado.   |
| MEDIO     | CFDI              | `Q-001` sobre `folioFiscal` duplicado continúa abierta.                      | Respuesta de negocio a duplicados no está definida. | Aprobación explícita de Product Owner y pruebas de la política elegida.     |
| MEDIO     | Documentación     | Algunas superficies contienen historial o marcadores junto a fuentes vivas.  | Incorporación basada en información desactualizada. | Consultar `AI_CONTEXT.md`, `PROJECT_INDEX.md` y checklist antes de actuar.  |
| MEDIO     | Storage/XML       | URL prefirmada, CORS y parseo de contenido no confiable requieren controles. | Carga fallida o procesamiento inseguro.             | Pruebas de integración, límites de XML y validación de objeto/encoding.     |
| BAJO      | IA/RAG/SAT        | Diseño y prototipos visuales sin módulo productivo.                          | Expectativas de capacidades no entregadas.          | Etiquetar como futuro hasta que exista implementación verificable.          |

## 12. Referencias cruzadas

- [AI OS — índice maestro](README.md)
- [AI OS — punto de entrada para IA](00_AI_START_HERE.md)
- [AI OS — contexto de proyecto](01_PROJECT_CONTEXT.md)
- [AI OS — modelos de IA](04_AI_MODELS.md)
- [AI OS — inventario de activos](19_PROJECT_INVENTORY.md)
- [AI OS — grafo de dependencias](20_DEPENDENCY_GRAPH.md)
- [Contexto maestro](../../MASTER_CONTEXT.md)
- [Estado operativo vivo](../../AI_CONTEXT.md)
- [Índice de documentación](../../PROJECT_INDEX.md)
- [Plan y checklist de EWO-005](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md)
- [Arquitectura de software](../07_SOFTWARE_ARCHITECTURE.md)
- [Diseño de API](../08_API_DESIGN.md)
- [Diseño de base de datos](../09_DATABASE_DESIGN.md)

> Actualiza esta enciclopedia cuando aparezca, se retire o cambie materialmente un módulo, su contrato, sus dependencias o su estado de integración. Para el avance diario, consulta y actualiza exclusivamente [`AI_CONTEXT.md`](../../AI_CONTEXT.md).
