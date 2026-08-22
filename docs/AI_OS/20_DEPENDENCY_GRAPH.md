# AI OS — Grafo de dependencias de ContaIA

| Campo              | Valor                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Estado             | Inventario estático de dependencias                                                                                        |
| Fecha del snapshot | 2026-07-31                                                                                                                 |
| Base analizada     | `feature/frontend-ux-audit` · `95f21c77d836bf2bcb89348e02989c2e4ac743be`                                                   |
| Alcance            | Manifiestos de paquetes, importaciones, módulos NestJS, infraestructura, rutas frontend y documentos de autoridad          |
| Convención         | Línea continua: dependencia ejecutable/versionada. Línea discontinua: dependencia planificada o activo local sin integrar. |
| Fuente de estado   | [`AI_CONTEXT.md`](../../AI_CONTEXT.md); este documento no duplica el estado operativo.                                     |

## Índice

1. [Criterios](#1-criterios)
2. [Arquitectura general](#2-arquitectura-general)
3. [Dependencias backend](#3-dependencias-backend)
4. [Dependencias frontend](#4-dependencias-frontend)
5. [Prisma y PostgreSQL](#5-prisma-y-postgresql)
6. [BullMQ, Redis y workers](#6-bullmq-redis-y-workers)
7. [Storage](#7-storage)
8. [Parser XML](#8-parser-xml)
9. [IA, RAG y SAT](#9-ia-rag-y-sat)
10. [Flujo Upload → Worker → Parser → Persistencia](#10-flujo-upload--worker--parser--persistencia)
11. [Grafo de módulos NestJS](#11-grafo-de-módulos-nestjs)
12. [React y React Query](#12-react-y-react-query)
13. [Dependencias documentales](#13-dependencias-documentales)
14. [Dependencias externas declaradas](#14-dependencias-externas-declaradas)
15. [Riesgos y controles](#15-riesgos-y-controles)
16. [Referencias cruzadas](#16-referencias-cruzadas)

## 1. Criterios

| Campo            | Significado                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Origen / destino | Componente que consume y componente consumido.                                                                                                                              |
| Tipo             | `módulo`, `runtime`, `datos`, `infraestructura`, `cliente HTTP`, `documental`, `planificada` o `local`.                                                                     |
| Criticidad       | `CRÍTICA`: impide arrancar o preservar datos; `ALTA`: bloquea una capacidad principal; `MEDIA`: degrada una capacidad; `BAJA`: afecta experiencia, mantenimiento o proceso. |
| Riesgo           | Consecuencia si la dependencia falta, falla o cambia de forma incompatible.                                                                                                 |
| Impacto          | Efecto observable en producto, datos u operación.                                                                                                                           |

Los hallazgos provienen del código y manifiestos presentes. No se infiere que un servicio externo esté disponible, que una migración esté aplicada o que un flujo planificado funcione solo porque exista documentación o una dependencia instalada.

## 2. Arquitectura general

```mermaid
flowchart LR
    Browser["Navegador"] --> Web["apps/web<br/>Next.js + React"]
    Web -->|"HTTPS /api/v1"| Api["apps/api<br/>NestJS"]
    Web -->|"PUT URL prefirmada"| ObjectStore["MinIO / S3 compatible"]

    Api --> Config["@contaia/config<br/>+ validation"]
    Api --> Common["CommonModule<br/>seguridad y guards"]
    Api --> Db["@contaia/database<br/>Prisma"]
    Db --> Pg[("PostgreSQL")]

    Api --> Documents["DocumentsModule"]
    Documents --> Storage["StorageModule"]
    Storage --> ObjectStore
    Documents --> Jobs["JobsModule"]
    Jobs --> Queue["BullMQ: xml-extraction"]
    Queue --> Redis[("Redis")]

    Queue -. "worker futuro" .-> Worker["Worker XML"]
    Worker -. "Sprint 3/4" .-> Parser["XmlProcessingModule<br/>fast-xml-parser"]
    Parser -. "agregado CFDI" .-> Cfdi["PersistCfdiAggregateService"]
    Cfdi --> Db
```

La ruta continua de documentos ya llega a `Job` y a la cola. El worker, parser y llamada de persistencia desde un consumidor no están ensamblados en `AppModule`; las aristas discontinuas son diseño previsto, no comportamiento disponible. Véanse [§6](#6-bullmq-redis-y-workers), [§8](#8-parser-xml) y [§10](#10-flujo-upload--worker--parser--persistencia).

## 3. Dependencias backend

| Origen                   | Destino                                                                                             | Tipo                     | Criticidad                   | Riesgo                                                       | Impacto                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------- | ------------------------ | ---------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| `main.ts`                | `@contaia/config/server`                                                                            | runtime/configuración    | CRÍTICA                      | Configuración inválida o secretos ausentes.                  | La API no arranca de forma segura.                               |
| `main.ts`                | `AppModule`, Helmet, CORS, cookies, pipes, filtros, Swagger                                         | bootstrap                | CRÍTICA                      | Omitir controles globales o cambiar su orden.                | Seguridad, contrato HTTP y manejo de errores se degradan.        |
| `AppModule`              | `ConfigModule` y `CommonModule`                                                                     | módulo global            | CRÍTICA                      | Providers globales no disponibles.                           | Guards, JWT, configuración y servicios comunes fallan.           |
| `AppModule`              | módulos de dominio: organizaciones, empresas, autenticación, usuarios, RBAC, auditoría y documentos | módulo NestJS            | ALTA                         | Un módulo deja de registrarse.                               | Sus controladores y providers no se exponen.                     |
| `CommonModule`           | repositorios de sesión, membresía, rol y usuario                                                    | módulo global / datos    | ALTA                         | Dependencia cruzada mal resuelta o repositorio incompatible. | Autenticación y autorización no pueden resolver contexto.        |
| `AuthenticationModule`   | `@contaia/database`, JWT, Argon2, TOTP, QR, emisor de correo                                        | datos / seguridad        | CRÍTICA                      | Tokens, hashes o MFA incompatibles.                          | Login, sesiones y MFA fallan o se vuelven inseguros.             |
| `CompaniesModule`        | `OrganizationsModule`                                                                               | módulo NestJS            | ALTA                         | Empresa sin organización válida.                             | Gestión multiempresa queda bloqueada.                            |
| `RolesPermissionsModule` | `CompaniesModule`                                                                                   | módulo NestJS            | ALTA                         | No se valida el contexto de empresa.                         | Invitaciones y membresías pueden fallar.                         |
| `DocumentsModule`        | `StorageModule`                                                                                     | módulo / infraestructura | ALTA                         | No se generan/verifican objetos ni URLs prefirmadas.         | No se puede cargar o confirmar un documento.                     |
| `DocumentsModule`        | `JobsModule`                                                                                        | módulo / asíncrono       | ALTA                         | No se crea o encola el trabajo tras confirmar carga.         | El documento no avanza a procesamiento.                          |
| `DocumentsModule`        | `@contaia/database` vía repositorio                                                                 | datos                    | CRÍTICA                      | Transiciones o aislamiento tenant incorrectos.               | Inconsistencia entre documento, empresa y job.                   |
| `JobsModule`             | `@contaia/config/server` y `SERVER_CONFIG`                                                          | configuración            | ALTA                         | Redis se configura de forma divergente.                      | La publicación de jobs falla o se conecta al destino equivocado. |
| `JobsModule`             | `@nestjs/bullmq` / `bullmq`                                                                         | runtime/asíncrono        | ALTA                         | La cola no se registra o no publica.                         | Los jobs quedan sin transporte asíncrono.                        |
| `JobsModule`             | `@contaia/database`                                                                                 | datos                    | ALTA                         | Job sin persistencia idempotente.                            | No hay trazabilidad ni recuperación fiable.                      |
| `StorageModule`          | `@contaia/config/server`                                                                            | configuración            | ALTA                         | Endpoint, bucket o credenciales incompletas.                 | La aplicación falla temprano o el storage no funciona.           |
| `StorageModule`          | SDK AWS S3                                                                                          | infraestructura          | ALTA                         | Incompatibilidad con endpoint S3.                            | No hay URLs prefirmadas ni verificación de objetos.              |
| `Cfdi`                   | `@contaia/database` / transacción Prisma                                                            | datos                    | CRÍTICA                      | Se rompen las invariantes del agregado CFDI.                 | Persistencia parcial o inconsistente.                            |
| `HealthModule`           | `@contaia/database` y `RedisService`                                                                | observabilidad           | MEDIA                        | Un healthcheck no refleja una dependencia caída.             | Diagnóstico operativo incorrecto.                                |
| `XmlProcessingModule`    | NestJS                                                                                              | módulo                   | BAJA hoy / ALTA al activarse | Se asume que parsea XML por existir.                         | Actualmente no aporta providers ni rutas ejecutables.            |

### Paquetes internos consumidos por backend

| Origen     | Destino               | Tipo                 | Criticidad | Riesgo                                  | Impacto                                                |
| ---------- | --------------------- | -------------------- | ---------- | --------------------------------------- | ------------------------------------------------------ |
| `apps/api` | `@contaia/config`     | workspace/runtime    | CRÍTICA    | Configuración no validada.              | Bootstrap y módulos pierden configuración consistente. |
| `apps/api` | `@contaia/database`   | workspace/datos      | CRÍTICA    | Cliente o tipos Prisma incompatibles.   | Las operaciones de persistencia fallan.                |
| `apps/api` | `@contaia/types`      | workspace/contrato   | MEDIA      | Contratos API divergentes.              | Respuestas y cliente pueden desalinearse.              |
| `apps/api` | `@contaia/validation` | workspace/validación | ALTA       | Esquemas de entorno o DTOs divergentes. | Validaciones dejan de ser consistentes.                |

## 4. Dependencias frontend

| Origen                      | Destino                                                 | Tipo                    | Criticidad         | Riesgo                                              | Impacto                                                   |
| --------------------------- | ------------------------------------------------------- | ----------------------- | ------------------ | --------------------------------------------------- | --------------------------------------------------------- |
| `RootLayout`                | `QueryProvider`                                         | React / estado servidor | ALTA               | Hooks de consulta fuera del provider.               | Las consultas y mutaciones fallan en tiempo de ejecución. |
| Rutas App Router            | Next.js `Link`, `navigation`, middleware                | framework               | ALTA               | Rutas o redirecciones incompatibles.                | Navegación, protección y contexto de empresa se degradan. |
| Componentes de formularios  | React Hook Form + resolvers Zod                         | UI / validación         | MEDIA              | Validación de cliente divergente.                   | Errores de captura y experiencia de formulario.           |
| Hooks                       | TanStack React Query                                    | cliente HTTP / caché    | ALTA               | Claves o invalidaciones incorrectas.                | Datos obsoletos o mutaciones sin reflejo en UI.           |
| Hooks y clientes            | `apiRequest`                                            | cliente HTTP            | CRÍTICA            | Base URL, cookies o CSRF incompatibles.             | El frontend no consume la API protegida.                  |
| `apiRequest`                | `NEXT_PUBLIC_API_URL` mediante `@contaia/config/client` | configuración           | CRÍTICA            | URL pública mal configurada.                        | Todas las solicitudes a API fallan.                       |
| UI web                      | `@contaia/ui`                                           | workspace / diseño      | MEDIA              | Componentes compartidos incompatibles.              | Errores visuales o de compilación.                        |
| UI web                      | `@contaia/types`                                        | workspace / contrato    | MEDIA              | Tipos de cliente y servidor divergen.               | Errores de integración o tipos falsos.                    |
| Sesión                      | Zustand                                                 | estado local            | MEDIA              | Estado de usuario desincronizado con sesión remota. | Navegación y contexto visual incorrectos.                 |
| `use-upload-document` local | `documents-client` local                                | local / cliente         | ALTA si se integra | Contrato espejo diverge de DTOs backend.            | Carga de documentos rota o datos inconsistentes.          |
| `documents-client` local    | URL prefirmada S3                                       | cliente directo         | ALTA si se integra | El navegador no puede cargar binario o CORS falla.  | La carga se interrumpe antes de confirmar.                |

Los activos de documentos y `demo` del frontend están sin seguimiento en el snapshot. Se representan para trazabilidad, pero no deben tratarse como capacidad integrada sin revisión y cierre de EWO.

## 5. Prisma y PostgreSQL

```mermaid
flowchart LR
    Schema["schema.prisma"] --> Generate["Prisma generate"]
    Generate --> Client["@prisma/client<br/>exportado por @contaia/database"]
    Migrations["prisma/migrations/*.sql"] --> Pg[("PostgreSQL")]
    Client --> Pg

    Repositories["Repositorios backend"] --> Client
    CfdiPersist["PersistCfdiAggregateService"] -->|"$transaction"| Client
    Health["HealthService"] -->|"checkDatabaseConnection"| Client
```

| Origen                  | Destino                                    | Tipo                         | Criticidad | Riesgo                                     | Impacto                                         |
| ----------------------- | ------------------------------------------ | ---------------------------- | ---------- | ------------------------------------------ | ----------------------------------------------- |
| `schema.prisma`         | cliente Prisma generado                    | código generado              | CRÍTICA    | Esquema y cliente desincronizados.         | Tipos u operaciones no corresponden a la BD.    |
| Migraciones versionadas | PostgreSQL                                 | datos / evolución de esquema | CRÍTICA    | Esquema real diferente al esperado.        | Fallos de arranque, consultas o integridad.     |
| `@contaia/database`     | `@prisma/client`                           | runtime/datos                | CRÍTICA    | Cliente Prisma no generado o incompatible. | Todos los repositorios se ven afectados.        |
| Repositorios backend    | `prisma` exportado por `@contaia/database` | datos                        | CRÍTICA    | Bypass o cambios no transaccionales.       | Riesgo de pérdida de aislamiento e invariantes. |
| Persistencia CFDI       | `prisma.$transaction`                      | transacción                  | CRÍTICA    | Persistencia parcial tras error.           | Agregado CFDI inconsistente.                    |
| Seed                    | Argon2 y Prisma                            | inicialización               | MEDIA      | Datos de desarrollo incompatibles.         | Entorno local no reproducible.                  |

Prisma no debe importarse desde el navegador. El cliente local de documentos declara expresamente tipos espejo para evitar depender de `@contaia/database` en código cliente.

## 6. BullMQ, Redis y workers

| Origen                     | Destino                       | Tipo                     | Criticidad | Riesgo                                          | Impacto                                                                         |
| -------------------------- | ----------------------------- | ------------------------ | ---------- | ----------------------------------------------- | ------------------------------------------------------------------------------- |
| `JobsModule`               | `BullModule.forRootAsync`     | módulo / infraestructura | ALTA       | Conexión Redis incorrecta.                      | No se registra la cola.                                                         |
| `JobsModule`               | cola `xml-extraction`         | productor                | ALTA       | Nombre o contrato de cola incompatible.         | Jobs no llegan al consumidor futuro.                                            |
| `JobsService`              | `JobsRepository`              | dominio / datos          | ALTA       | Idempotencia o transición de estado incorrecta. | Duplicados o jobs no trazables.                                                 |
| `BullMqJobsQueueAdapter`   | BullMQ `Queue`                | adaptador / runtime      | ALTA       | Error al publicar en Redis.                     | El procesamiento asíncrono no inicia.                                           |
| `DisabledJobsQueueAdapter` | `REDIS_ENABLED=false`         | fallback                 | MEDIA      | Se confunde modo deshabilitado con éxito.       | No se publican trabajos; debe devolverse el comportamiento de dominio esperado. |
| Redis                      | `JobsModule` y `HealthModule` | infraestructura          | ALTA       | Indisponibilidad o URL incorrecta.              | Falla cola y se degrada readiness.                                              |
| Worker XML                 | cola `xml-extraction`         | planificada              | ALTA       | Se asume consumidor inexistente.                | Los jobs pueden permanecer pendientes.                                          |

`JobsModule` es productor únicamente. No se encontró `@Processor`, instancia `Worker` o un módulo de worker registrado. El valor `maxRetriesPerRequest: null` prepara la conexión para un worker futuro, pero no lo crea.

## 7. Storage

| Origen               | Destino                          | Tipo                               | Criticidad                        | Riesgo                                                | Impacto                                                 |
| -------------------- | -------------------------------- | ---------------------------------- | --------------------------------- | ----------------------------------------------------- | ------------------------------------------------------- |
| `DocumentsService`   | token `STORAGE_ADAPTER`          | módulo / inversión de dependencias | ALTA                              | Acoplamiento directo al SDK o provider ausente.       | Carga y confirmación de documentos fallan.              |
| `StorageModule`      | `S3StorageAdapter`               | infraestructura                    | ALTA                              | Configuración S3 incompleta o proveedor incompatible. | No hay URL prefirmada ni consulta de metadatos.         |
| `StorageModule`      | `DisabledStorageAdapter`         | fallback                           | MEDIA                             | Se intenta operar con storage apagado.                | Error de dominio controlado; no se almacena el archivo. |
| `S3StorageAdapter`   | `@aws-sdk/client-s3` y presigner | SDK externo                        | ALTA                              | Cambio incompatible de SDK o endpoint.                | Fallan PUT prefirmados y verificaciones.                |
| `docker-compose.yml` | MinIO + `minio-init`             | infraestructura local              | ALTA para desarrollo              | Bucket inexistente o servicio caído.                  | Pruebas/manual local no puede cargar documentos.        |
| Navegador            | URL prefirmada                   | transferencia directa              | ALTA si frontend local se integra | CORS o expiración de URL.                             | Binario no se carga; confirmación posterior falla.      |

El objeto binario evita pasar por el backend. El backend mantiene autorización, creación de registro, emisión de URL y verificación al confirmar. Véase [§10](#10-flujo-upload--worker--parser--persistencia).

## 8. Parser XML

| Origen                  | Destino                      | Tipo                  | Criticidad                   | Riesgo                                             | Impacto                                             |
| ----------------------- | ---------------------------- | --------------------- | ---------------------------- | -------------------------------------------------- | --------------------------------------------------- |
| `apps/api/package.json` | `fast-xml-parser@5.10.1`     | dependencia declarada | BAJA hoy / ALTA al activarse | Se confunde instalación con parser integrado.      | No existe extracción funcional solo por instalarla. |
| `XmlProcessingModule`   | NestJS                       | frontera modular      | BAJA hoy                     | El módulo está vacío.                              | No provee validación ni extracción todavía.         |
| Prevalidación XML local | `XmlProcessingModule` futuro | local / planificada   | ALTA si se integra           | Código no revisado ni registrado se asume oficial. | Riesgo de seguridad o contrato no validado.         |
| Parser futuro           | `CfdiAggregate`              | planificada / dominio | CRÍTICA al activarse         | Mapeo XML–agregado incorrecto.                     | CFDI y sus impuestos pueden persistirse mal.        |

No se documenta una dependencia de parser hacia SAT: el parser opera sobre el XML recibido; no se encontró cliente HTTP, SDK o credencial de SAT/PAC.

## 9. IA, RAG y SAT

| Origen             | Destino                           | Tipo                         | Criticidad                              | Riesgo                                                | Impacto                                              |
| ------------------ | --------------------------------- | ---------------------------- | --------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------- |
| Producto ContaIA   | Arquitectura IA y RAG documentada | documental / producto futuro | MEDIA                                   | Confundir diseño con servicio ejecutable.             | Expectativas de IA no respaldadas por código.        |
| `AI_PLAYBOOK.md`   | Roles de IA colaboradores         | documental / proceso         | MEDIA                                   | Tomar decisiones técnicas sin la fuente de autoridad. | Trabajo no trazable o sin auditoría requerida.       |
| IA/RAG de producto | Código backend/frontend           | dependencia ausente          | BAJA hoy                                | No existe módulo ni proveedor de IA verificado.       | Chat, recuperación y agentes no están implementados. |
| ContaIA            | SAT/PAC                           | dependencia ausente          | ALTA para una futura integración fiscal | Afirmar validación fiscal o timbrado inexistente.     | Riesgo funcional y de cumplimiento.                  |

Hecho comprobado: no se encontró integración directa con SAT, PAC, timbrado o declaraciones. ContaIA procesa documentos CFDI recibidos; cualquier integración externa futura requiere contrato, autorización, seguridad y pruebas. Fuentes: [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md) y [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md).

## 10. Flujo Upload → Worker → Parser → Persistencia

```mermaid
sequenceDiagram
    participant U as Usuario / navegador
    participant W as Next.js local
    participant A as Documents API
    participant S as S3 / MinIO
    participant J as Jobs + BullMQ
    participant R as Redis
    participant K as Worker XML futuro
    participant P as Parser futuro
    participant D as Prisma / PostgreSQL

    U->>W: Selecciona archivo
    W->>A: POST iniciar carga
    A->>D: Crea Document PENDING_UPLOAD
    A->>S: Genera URL prefirmada
    A-->>W: documentId + uploadUrl
    W->>S: PUT binario directo
    W->>A: POST confirmar carga
    A->>S: Verifica metadatos
    A->>D: Transición a PROCESSING + Job
    A->>J: Publica xml-extraction
    J->>R: Persiste job de cola
    Note over K,P: No implementado ni registrado
    R-->>K: Consume job (futuro)
    K->>S: Descarga Buffer XML (futuro)
    K->>P: Valida y extrae agregado (futuro)
    P->>D: Persiste CFDI en transacción (futuro)
```

| Fase            | Origen               | Destino           | Tipo                      | Criticidad | Riesgo                                  | Impacto                                     |
| --------------- | -------------------- | ----------------- | ------------------------- | ---------- | --------------------------------------- | ------------------------------------------- |
| 1. Inicio       | Cliente web          | Documents API     | HTTP                      | ALTA       | DTO/autorización inválidos.             | No se crea documento ni URL.                |
| 2. Registro     | Documents API        | PostgreSQL        | datos                     | CRÍTICA    | No se conserva estado inicial.          | No hay trazabilidad de carga.               |
| 3. Binario      | Navegador            | MinIO/S3          | URL prefirmada            | ALTA       | URL expirada o CORS.                    | El archivo no llega al objeto storage.      |
| 4. Confirmación | Cliente web          | Documents API     | HTTP                      | ALTA       | Cliente confirma un objeto inexistente. | El backend debe rechazar o no encolar.      |
| 5. Verificación | Documents API        | StorageAdapter    | infraestructura           | ALTA       | Metadatos/objeto no coinciden.          | Se evita procesar contenido no verificable. |
| 6. Encolado     | Documents API        | Jobs/BullMQ/Redis | asíncrono                 | ALTA       | Publicación o idempotencia falla.       | Documento no se procesa.                    |
| 7. Consumo      | Worker futuro        | `xml-extraction`  | planificada               | ALTA       | No existe consumidor.                   | Jobs permanecen pendientes.                 |
| 8. Extracción   | Worker futuro        | Parser futuro     | planificada               | CRÍTICA    | XML hostil o extracción incorrecta.     | Datos CFDI erróneos o rechazo seguro.       |
| 9. Persistencia | Parser/worker futuro | CFDI + Prisma     | planificada / transacción | CRÍTICA    | Falla una invariante del agregado.      | Persistencia debe fallar atómicamente.      |

## 11. Grafo de módulos NestJS

```mermaid
flowchart TB
    App["AppModule"] --> Config["ConfigModule (global)"]
    App --> Common["CommonModule (global)"]
    App --> Health["HealthModule"]
    App --> Org["OrganizationsModule"]
    App --> Companies["CompaniesModule"]
    App --> Auth["AuthenticationModule"]
    App --> Users["UsersModule"]
    App --> Rbac["RolesPermissionsModule"]
    App --> Audit["AuditModule"]
    App --> Docs["DocumentsModule"]

    Companies --> Org
    Rbac --> Companies
    Docs --> Storage["StorageModule"]
    Docs --> Jobs["JobsModule"]

    Common --> AuthRepos["Sesiones"]
    Common --> RbacRepos["Membresías y roles"]
    Common --> UserRepos["Usuarios"]

    Xml["XmlProcessingModule"] -. "no importado por AppModule" .-> App
    Cfdi["CFDI repositorios/servicio"] -. "sin módulo NestJS registrado" .-> Xml
```

| Origen                   | Destino                        | Tipo                    | Criticidad          | Riesgo                                       | Impacto                                    |
| ------------------------ | ------------------------------ | ----------------------- | ------------------- | -------------------------------------------- | ------------------------------------------ |
| `AppModule`              | `ConfigModule`, `CommonModule` | módulo global           | CRÍTICA             | Providers esenciales ausentes.               | Fallo transversal.                         |
| `AppModule`              | Módulos de dominio registrados | módulo                  | ALTA                | Endpoint/provider no cargado.                | Dominio no disponible.                     |
| `CompaniesModule`        | `OrganizationsModule`          | import directo          | ALTA                | Relación empresa-organización inconsistente. | Operaciones de empresa fallan.             |
| `RolesPermissionsModule` | `CompaniesModule`              | import directo          | ALTA                | RBAC sin contexto de empresa.                | Membresías e invitaciones fallan.          |
| `DocumentsModule`        | `StorageModule`, `JobsModule`  | import directo          | ALTA                | Flujo documental incompleto.                 | No se carga/confirma/encola.               |
| `CommonModule`           | Repositorios de otros dominios | provider global         | ALTA                | Dependencia transversal circular o rota.     | Guards/autorización fallan.                |
| `XmlProcessingModule`    | `AppModule`                    | no existe / planificada | ALTA al activar XML | Falta de ensamblaje.                         | Ningún provider XML se ejecuta.            |
| `Cfdi`                   | módulo NestJS                  | no existe / interno     | MEDIA               | Se asume endpoint o DI formal inexistente.   | Uso solo por integración futura explícita. |

## 12. React y React Query

```mermaid
flowchart LR
    Layout["app/layout.tsx"] --> Provider["QueryProvider"]
    Provider --> Client["QueryClient<br/>staleTime 30s / retry 1"]
    Routes["Páginas y componentes"] --> Hooks["hooks/use-*.ts"]
    Hooks --> Client
    Hooks --> Clients["lib/*-client.ts"]
    Clients --> Http["lib/http.ts"]
    Http --> Env["@contaia/config/client"]
    Http --> API["/api/v1"]
    Routes --> UI["@contaia/ui"]
    Routes --> Forms["React Hook Form + Zod"]
    Routes --> Store["Zustand session store"]
```

| Origen            | Destino                                   | Tipo              | Criticidad | Riesgo                                      | Impacto                                                      |
| ----------------- | ----------------------------------------- | ----------------- | ---------- | ------------------------------------------- | ------------------------------------------------------------ |
| `QueryProvider`   | `QueryClientProvider`                     | React Query       | ALTA       | Provider ausente.                           | Fallo de hooks de consulta/mutación.                         |
| `QueryClient`     | query/mutation hooks                      | caché             | ALTA       | Configuración o invalidación incorrecta.    | UI desactualizada o reintentos no deseados.                  |
| Hooks de consulta | clientes `auth`, `companies`, `documents` | cliente HTTP      | ALTA       | Contrato de respuesta divergente.           | Datos no cargan o se muestran incorrectamente.               |
| Mutaciones        | invalidación de claves de query           | caché             | MEDIA      | Claves inconsistentes.                      | Interfaz no refleja cambios remotos.                         |
| `http.ts`         | cookies de sesión + cabecera CSRF         | seguridad cliente | CRÍTICA    | Se omite `credentials: include` o CSRF.     | Operaciones autenticadas/mutantes fallan o quedan expuestas. |
| Componentes       | `@contaia/ui`                             | UI compartida     | MEDIA      | Cambio incompatible.                        | Fallos de compilación/estilo.                                |
| Formularios       | React Hook Form + Zod                     | validación        | MEDIA      | Reglas cliente inconsistentes con servidor. | Retroalimentación incorrecta antes de enviar.                |
| Store de sesión   | Zustand                                   | estado local      | MEDIA      | Caché de sesión obsoleta.                   | Navegación o presentación incorrecta.                        |

## 13. Dependencias documentales

```mermaid
flowchart TD
    Start["Nueva IA / nueva tarea"] --> AIC["AI_CONTEXT.md<br/>estado vivo"]
    AIC --> StartHere["00_AI_START_HERE.md"]
    StartHere --> AIOS["AI OS README"]
    AIOS --> Project["01_PROJECT_CONTEXT.md"]
    Project --> Master["MASTER_CONTEXT.md<br/>contexto y principios"]
    Project --> Index["PROJECT_INDEX.md<br/>fuentes especializadas"]
    Index --> Specs["docs/00–30"]
    Index --> EWO["docs/engineering<br/>plan, checklist, auditorías"]
    Master --> Decisions["brain/DECISIONS.md"]
    Master --> Playbook["AI_PLAYBOOK.md"]
    EWO --> Audits["auditorías finales"]
```

| Origen                  | Destino                                                   | Tipo                         | Criticidad           | Riesgo                                      | Impacto                                  |
| ----------------------- | --------------------------------------------------------- | ---------------------------- | -------------------- | ------------------------------------------- | ---------------------------------------- |
| `00_AI_START_HERE.md`   | `AI_CONTEXT.md`                                           | documental / estado          | CRÍTICA              | Trabajar con estado histórico.              | Se ejecuta la tarea equivocada.          |
| AI OS `README.md`       | `MASTER_CONTEXT.md`, `PROJECT_INDEX.md`, `AI_PLAYBOOK.md` | documental / gobierno        | ALTA                 | Fuente incorrecta o jerarquía ignorada.     | Decisiones sin contexto o protocolo.     |
| `01_PROJECT_CONTEXT.md` | PRD, arquitectura, API, datos, seguridad, IA              | documental / especialización | ALTA                 | Resumen sustituye fuente normativa/técnica. | Requisitos o diseño mal interpretados.   |
| EWO-005 plan/checklist  | addendum y auditorías                                     | documental / trazabilidad    | CRÍTICA para EWO-005 | Saltar gates o usar estado histórico.       | Trabajo no autorizado o cierre inválido. |
| `brain/DECISIONS.md`    | decisiones técnicas                                       | documental / arquitectura    | ALTA                 | Reabrir o contradecir decisiones aceptadas. | Deuda e inconsistencias arquitectónicas. |
| Este documento          | [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md)      | documental / inventario      | MEDIA                | Grafo sin contexto de activos ni estado.    | Diagnóstico incompleto.                  |

## 14. Dependencias externas declaradas

Las siguientes son dependencias directas declaradas en los manifiestos. El lockfile decide las versiones resueltas transitivas. Se agrupan por consumidor para evitar presentar dependencias de desarrollo como dependencias del runtime de producción.

| Origen                                    | Destino                                                                                                 | Tipo                    | Criticidad    | Riesgo                                             | Impacto                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------- | ------------- | -------------------------------------------------- | ------------------------------------------------- |
| Raíz                                      | `turbo`, TypeScript, Prettier, Husky, lint-staged, Commitlint, Rimraf                                   | desarrollo / calidad    | MEDIA         | Toolchain incompatible.                            | Build, formato o hooks fallan.                    |
| `@contaia/api`                            | NestJS (`common`, `core`, `platform-express`, `swagger`, `throttler`, `event-emitter`, `jwt`, `bullmq`) | runtime backend         | CRÍTICA       | Cambio incompatible de framework.                  | API, auth, OpenAPI y colas fallan.                |
| `@contaia/api`                            | `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, BullMQ, ioredis, fast-xml-parser                 | runtime infraestructura | ALTA          | SDK/cola/parser incompatible.                      | Storage, trabajos o XML fallan al usarse.         |
| `@contaia/api`                            | Argon2, `otplib`, QRCode, Helmet, cookie-parser, class-validator/transformer, RxJS                      | runtime seguridad/HTTP  | ALTA          | Controles de seguridad o validación incompatibles. | Autenticación, MFA, cabeceras y DTOs se degradan. |
| `@contaia/web`                            | Next.js, React, React DOM                                                                               | runtime frontend        | CRÍTICA       | Incompatibilidad de framework.                     | Aplicación web no compila o renderiza.            |
| `@contaia/web`                            | React Query, React Hook Form, resolvers Zod, Zod, Zustand                                               | runtime frontend        | ALTA          | Estado, validación o caché incongruentes.          | Formularios y datos remotos fallan.               |
| `@contaia/database`                       | `@prisma/client`, Argon2                                                                                | runtime datos           | CRÍTICA       | Cliente de BD/seed incompatible.                   | Persistencia o inicialización falla.              |
| `@contaia/config` y `@contaia/validation` | Zod                                                                                                     | runtime configuración   | ALTA          | Esquemas no compatibles.                           | Variables inválidas llegan a runtime.             |
| `@contaia/ui`                             | `clsx`, `tailwind-merge`                                                                                | runtime UI              | BAJA          | Clases CSS mal compuestas.                         | Defectos de presentación.                         |
| Infraestructura local                     | PostgreSQL 16, Redis 7, MinIO y MinIO Client                                                            | Docker/desarrollo       | ALTA en local | Contenedor o volumen no disponible.                | Entorno local incompleto.                         |
| Pruebas                                   | Jest, ts-jest, Supertest; Vitest, Testing Library, jsdom                                                | desarrollo / pruebas    | MEDIA         | Entorno de pruebas incompatible.                   | No se valida regresión localmente.                |
| Lint                                      | ESLint, plugins TypeScript/import/React/JSX a11y, Tailwind, PostCSS, Autoprefixer                       | desarrollo / calidad    | BAJA          | Reglas no ejecutan o generan falso positivo.       | Menor control de calidad visual/estático.         |

Dependencias internas directas:

| Origen            | Destino                                              | Tipo      | Criticidad | Riesgo                              | Impacto                                  |
| ----------------- | ---------------------------------------------------- | --------- | ---------- | ----------------------------------- | ---------------------------------------- |
| `@contaia/config` | `@contaia/validation`                                | workspace | ALTA       | Configuración no comparte esquemas. | Validación de entorno inconsistente.     |
| `@contaia/api`    | `@contaia/config`, `database`, `types`, `validation` | workspace | CRÍTICA    | Contratos internos desalineados.    | API no arranca o persiste correctamente. |
| `@contaia/web`    | `@contaia/config`, `types`, `ui`                     | workspace | ALTA       | Contrato/estilos incompatibles.     | Frontend no compila o se comunica mal.   |

## 15. Riesgos y controles

| ID    | Severidad | Dependencia afectada                       | Riesgo                                                      | Impacto                                                 | Control recomendado                                                                                               |
| ----- | --------- | ------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| DG-01 | ALTO      | Documents → Jobs → Worker                  | El consumidor XML no existe.                                | Jobs pueden quedar pendientes y los CFDI no se extraen. | No prometer procesamiento automático; implementar worker solo en la tarea autorizada con pruebas de recuperación. |
| DG-02 | ALTO      | Frontend local de documentos → API/Storage | Archivos cliente y hooks no están seguidos por Git.         | El contrato puede divergir antes de revisión.           | Aislar el cambio, validar DTOs/CORS/CSRF y auditar antes de integrarlo.                                           |
| DG-03 | ALTO      | Prisma → PostgreSQL                        | Migraciones y esquema real pueden diferir por entorno.      | Fallos de datos o despliegue.                           | Validar con el entorno objetivo y el procedimiento de migración antes de liberar.                                 |
| DG-04 | MEDIO     | Estado documental                          | Fuentes históricas pueden contradecir el estado vivo.       | Se toma una dependencia planificada como existente.     | Consultar `AI_CONTEXT.md` y el checklist de la EWO antes de actuar.                                               |
| DG-05 | MEDIO     | Storage URL prefirmada                     | Expiración/CORS/configuración S3.                           | Carga binaria interrumpida.                             | Pruebas de integración con MinIO y políticas CORS/TTL explícitas.                                                 |
| DG-06 | MEDIO     | Parser XML futuro                          | XML no confiable y contrato de extracción aún no integrado. | Riesgo de seguridad y de datos fiscales erróneos.       | Límites de tamaño/encoding, prohibición de entidades y pruebas negativas antes de parsear.                        |
| DG-07 | MEDIO     | SAT/PAC                                    | No existe integración, pero el dominio es fiscal.           | Afirmaciones de validación fiscal sin respaldo.         | Mantener el límite: CFDI recibido; diseñar integración formal antes de declarar soporte SAT/PAC.                  |
| DG-08 | BAJO      | IA/RAG                                     | Diseño documental sin módulo de producto.                   | Expectativa de capacidades no disponibles.              | Etiquetar como futuro hasta que exista proveedor, contratos, seguridad y pruebas.                                 |

## 16. Referencias cruzadas

- [Índice del AI OS](README.md)
- [Punto de entrada para IA](00_AI_START_HERE.md)
- [Contexto de producto y alcance](01_PROJECT_CONTEXT.md)
- [Inventario técnico de activos](19_PROJECT_INVENTORY.md)
- [Contexto maestro](../../MASTER_CONTEXT.md)
- [Estado operativo vivo](../../AI_CONTEXT.md)
- [Plan, Addendum y checklist de EWO-005](../engineering/EWO-005_DOCUMENTS_FISCAL_PLAN.md)
- [Arquitectura de software](../07_SOFTWARE_ARCHITECTURE.md)
- [Diseño de API](../08_API_DESIGN.md)
- [Diseño de base de datos](../09_DATABASE_DESIGN.md)
- [Arquitectura de IA](../10_AI_ARCHITECTURE.md)

> Este grafo se actualiza cuando cambie una dependencia directa, el ensamblaje de módulos, una integración externa o la autoridad documental. Para cambios de estado diario se actualiza la fuente viva, no este documento.
