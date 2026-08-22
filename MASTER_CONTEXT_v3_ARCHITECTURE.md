# MASTER_CONTEXT_v3_ARCHITECTURE.md — Especificación Arquitectónica de `MASTER_CONTEXT_v3.md`

## Control del documento

| Campo                   | Valor                                                                                                                                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Documento               | `MASTER_CONTEXT_v3_ARCHITECTURE.md`                                                                                                                                                          |
| Versión                 | 0.1 — primer borrador completo de la especificación (Fase 0)                                                                                                                                 |
| Estado                  | Borrador                                                                                                                                                                                     |
| Fecha de creación       | 2026-08-03                                                                                                                                                                                   |
| Propietario             | Alejandro Reyes Bocanegra (Product Owner y Arquitecto de Producto de ContaIA)                                                                                                                |
| Snapshot base           | Rama `feature/frontend-ux-audit`, HEAD `b5b289d32fdcc8d7ab61fd62ecfe0316b8c75be8`, 2026-08-03                                                                                                |
| Documentos relacionados | [`MASTER_CONTEXT.md`](MASTER_CONTEXT.md) v2.1 · [`DOCUMENTATION_STYLE_GUIDE.md`](DOCUMENTATION_STYLE_GUIDE.md) · [`AI_PLAYBOOK.md`](AI_PLAYBOOK.md) · [`PROJECT_INDEX.md`](PROJECT_INDEX.md) |

> **Regla de alcance — leer antes de usar este documento.** Esto **no es** `MASTER_CONTEXT_v3.md`, ni un borrador suyo, ni contiene su contenido. Es la **especificación previa** que define qué debe ser ese documento, qué puede contener y qué tiene prohibido contener. `MASTER_CONTEXT_v3.md` **no existe todavía** y no debe crearse hasta que esta especificación esté aprobada por el responsable de producto.
>
> **Autoridad de este documento.** Especifica **gobierno documental**. No modifica ninguna decisión `D-001`–`D-009`, ninguna regla de negocio `BR-*`, ninguna arquitectura funcional, ni el estado de ninguna tarea de EWO. Donde este documento y un documento especializado parezcan discrepar sobre un hecho del proyecto, **prevalece el documento especializado**; este solo manda sobre la forma y la propiedad de la documentación.

---

## Índice

| Parte | Sección                                                                                            |
| ----- | -------------------------------------------------------------------------------------------------- |
| 1     | [Identidad y propósito de `MASTER_CONTEXT_v3.md`](#1-identidad-y-propósito-de-master_context_v3md) |
| 2     | [Alcance](#2-alcance)                                                                              |
| 3     | [Responsabilidades](#3-responsabilidades)                                                          |
| 4     | [Exclusiones](#4-exclusiones)                                                                      |
| 5     | [Audiencia](#5-audiencia)                                                                          |
| 6     | [Jerarquía de autoridad documental](#6-jerarquía-de-autoridad-documental)                          |
| 7     | [Matriz de propiedad por dominio](#7-matriz-de-propiedad-por-dominio)                              |
| 8     | [Matriz de fuentes de verdad](#8-matriz-de-fuentes-de-verdad)                                      |
| 9     | [Naturaleza del contenido — ocho categorías](#9-naturaleza-del-contenido--ocho-categorías)         |
| 10    | [Taxonomía obligatoria](#10-taxonomía-obligatoria)                                                 |
| 11    | [Estados documentales y técnicos permitidos](#11-estados-documentales-y-técnicos-permitidos)       |
| 12    | [Reglas para evitar duplicación](#12-reglas-para-evitar-duplicación)                               |
| 13    | [Reglas de referencias cruzadas](#13-reglas-de-referencias-cruzadas)                               |
| 14    | [Reglas de versionado](#14-reglas-de-versionado)                                                   |
| 15    | [Reglas de corrección histórica](#15-reglas-de-corrección-histórica)                               |
| 16    | [Reglas para contenido superado](#16-reglas-para-contenido-superado)                               |
| 17    | [Reglas de actualización](#17-reglas-de-actualización)                                             |
| 18    | [Estrategia RAG](#18-estrategia-rag)                                                               |
| 19    | [Metadata estándar por sección](#19-metadata-estándar-por-sección)                                 |
| 20    | [Arquitectura de 20 partes](#20-arquitectura-de-20-partes)                                         |
| 21    | [Contratos no negociables](#21-contratos-no-negociables)                                           |
| 22    | [Criterios de aceptación](#22-criterios-de-aceptación)                                             |
| 23    | [Riesgos](#23-riesgos)                                                                             |
| 24    | [Plan de migración desde `MASTER_CONTEXT.md`](#24-plan-de-migración-desde-master_contextmd)        |
| 25    | [Tratamiento de material no versionado](#25-tratamiento-de-material-no-versionado)                 |
| 26    | [Relación con el resto del ecosistema](#26-relación-con-el-resto-del-ecosistema)                   |

---

## 1. Identidad y propósito de `MASTER_CONTEXT_v3.md`

`MASTER_CONTEXT_v3.md` es la **puerta de entrada única y recuperable** al conocimiento de ContaIA: el documento que un lector —humano o IA— abre primero cuando no sabe nada del proyecto, y desde el cual llega a cualquier otro documento en un salto.

Se diferencia de la v2.1 vigente en tres cosas:

1. **Es recuperable por fragmentos** (RAG-first). La v2.1 se diseñó para leerse de principio a fin; la v3 se diseña para que cualquier sección se recupere aislada y siga siendo correcta y atribuible sin el resto del documento.
2. **Declara explícitamente su jerarquía de autoridad.** La v2.1 la insinúa en una nota de lectura; la v3 la convierte en estructura obligatoria (§6) con propietario declarado por dominio (§7, §8).
3. **Distingue formalmente la naturaleza de cada afirmación** —estado vivo, especificación, decisión, evidencia, auditoría, historial, propuesta, material no versionado (§9)— de modo que ninguna frase pueda leerse con más autoridad de la que tiene.

**Propósito operativo:** que cualquier agente que reciba únicamente `MASTER_CONTEXT_v3.md` pueda (a) entender qué es ContaIA, (b) saber qué tiene prohibido asumir, (c) identificar el documento propietario de cualquier pregunta que se le haga, y (d) reconocer cuándo debe detenerse por falta de fuente validada.

## 2. Alcance

**Dentro de alcance:**

- Contexto ejecutivo del producto, el dominio y la arquitectura, en profundidad de orientación —no de especificación.
- Jerarquía de autoridad documental y mapa de propiedad por dominio.
- Contratos no negociables vigentes, referenciados con su huella mínima verificable (§21).
- Taxonomía de artefactos del proyecto (§10) y vocabulario de estados (§11).
- Reglas de navegación hacia los documentos especializados, `brain/`, auditorías e historial.
- Gobierno del propio documento: versionado, actualización, corrección histórica y obsolescencia.

**Fuera de alcance (pertenece a otros documentos, se enlaza y no se copia):**

- Estado vivo de la sesión → [`AI_CONTEXT.md`](AI_CONTEXT.md).
- Detalle tarea por tarea de una EWO → checklist de esa EWO.
- Texto completo de decisiones → [`brain/DECISIONS.md`](brain/DECISIONS.md).
- Especificaciones técnicas por dominio → `docs/00`–`docs/30`.
- Historial cronológico → [`CHANGELOG.md`](CHANGELOG.md).
- Índice exhaustivo de archivos → [`PROJECT_INDEX.md`](PROJECT_INDEX.md).

## 3. Responsabilidades

`MASTER_CONTEXT_v3.md` **es responsable de**:

| #   | Responsabilidad                                                                                        |
| --- | ------------------------------------------------------------------------------------------------------ |
| 1   | Orientar en menos de 5 minutos a un lector sin contexto previo.                                        |
| 2   | Declarar qué documento manda sobre cada dominio, sin ambigüedad (§6, §7, §8).                          |
| 3   | Enunciar los principios y contratos que ningún trabajo puede violar (§21).                             |
| 4   | Enrutar cada pregunta a su documento propietario en un salto.                                          |
| 5   | Declarar los límites del conocimiento: qué está decidido, qué está abierto, qué está prohibido asumir. |
| 6   | Mantener su propia trazabilidad de versión y de contenido superado (§14, §15, §16).                    |

**No es responsable de** mantener actualizado ningún dato cuyo propietario sea otro documento. Si un dato de v3 queda desactualizado respecto de su propietario, el defecto es de v3 por haberlo copiado (§12), no del propietario por haber cambiado.

## 4. Exclusiones

Queda **prohibido** en `MASTER_CONTEXT_v3.md`:

- **Estado vivo.** Ningún «hoy vamos en la tarea X». Ese dato vive en `AI_CONTEXT.md` y cambia a diario.
- **Bitácora cronológica propia.** `DOCUMENTATION_STYLE_GUIDE.md` §4 admite una sola bitácora: `CHANGELOG.md`. La v3 puede tener a lo sumo una tabla de **hitos mayores** que enlace a `CHANGELOG.md`.
- **Reglas de negocio nuevas.** Toda `BR-*` nace en `docs/04_BUSINESS_RULES.md`.
- **Decisiones nuevas.** Toda `D-NNN` nace en `brain/DECISIONS.md`.
- **Criterios fiscales, contables o legales sin fuente validada** por el responsable de producto (`CLAUDE.md` regla 6). Sin excepción y sin «según el conocimiento general».
- **Contenido derivado de material no versionado** presentado como canónico (§25).
- **Copia de más de un párrafo** de cualquier otro documento (§12).
- **Números de sección de otros documentos como referencia principal** (§13).

## 5. Audiencia

| Audiencia                             | Qué necesita de v3                                                              | Ruta de entrada sugerida |
| ------------------------------------- | ------------------------------------------------------------------------------- | ------------------------ |
| **Responsable de producto**           | Estado de decisiones, alcance, riesgos y preguntas abiertas                     | Partes 1–5, 16–17        |
| **IA implementadora** (Claude Code)   | Límites de alcance, contratos no negociables, documento propietario por dominio | Partes 4, 7, 15, 18–19   |
| **IA auditora** (Codex)               | Criterios verificables, jerarquía de autoridad, evidencia esperada              | Partes 4, 15, 18, 20     |
| **IA de planeación** (ChatGPT u otra) | Contexto de producto y arquitectura para redactar Work Orders                   | Partes 2, 5–14           |
| **Desarrollador humano nuevo**        | Qué es el producto, cómo está construido, dónde está cada cosa                  | Partes 2–3, 9–13, 20     |
| **Auditor externo / cumplimiento**    | Trazabilidad de decisiones, seguridad, multiempresa y cumplimiento fiscal       | Partes 13–17             |

Los roles de IA y su protocolo están definidos en [`AI_PLAYBOOK.md`](AI_PLAYBOOK.md); v3 los referencia, no los redefine.

## 6. Jerarquía de autoridad documental

Regla de resolución de conflictos, de mayor a menor autoridad. **Ante contradicción, gana el nivel más alto**; si el conflicto es dentro del mismo nivel, gana el documento con fecha de actualización más reciente y se abre una entrada en `brain/QUESTIONS.md`.

| Nivel | Fuente                                                                                          | Por qué manda                                                          |
| ----- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **1** | **Evidencia ejecutable** — código, `schema.prisma`, migraciones aplicadas, pruebas en verde     | Es lo que el sistema realmente hace. Ningún documento la sobreescribe. |
| **2** | **Auditoría independiente** `PASSED` (`docs/engineering/audits/*_FINAL_AUDIT.md`)               | Único mecanismo que certifica que la evidencia cumple lo especificado. |
| **3** | **Decisión ratificada** (`brain/DECISIONS.md`, `D-001`–`D-009`)                                 | Vinculante por ratificación del responsable de producto.               |
| **4** | **Alcance de MVP** (`docs/01_PRD.md`)                                                           | Define qué entra y qué no en el producto.                              |
| **5** | **Reglas de negocio** (`docs/04_BUSINESS_RULES.md`, `BR-*`)                                     | Normativa funcional y fiscal validada.                                 |
| **6** | **Especificación por dominio** (`docs/05`–`docs/30`, addenda de EWO)                            | Diseño detallado del dominio correspondiente.                          |
| **7** | **`MASTER_CONTEXT_v3.md`**                                                                      | Orientación y enrutamiento. **Nunca gana** a los niveles 1–6.          |
| **8** | **Estado vivo** (`AI_CONTEXT.md`, `DASHBOARD.md`)                                               | Cierto solo para el instante en que se escribió.                       |
| **9** | **Propuesta / material no versionado** (`docs/AI_OS/`, `docs/frontend/`, cambios sin commitear) | **Sin autoridad.** Insumo, nunca norma (§25).                          |

> **Consecuencia deliberada:** `MASTER_CONTEXT_v3.md` está en el nivel 7, por debajo de toda especificación. Es un mapa, no un territorio. Un lector que solo lea v3 sabe _dónde_ está la verdad; no puede afirmar que _tiene_ la verdad.

## 7. Matriz de propiedad por dominio

Cada dominio tiene **exactamente un documento propietario**. Solo el propietario puede cambiar el hecho; los demás lo enlazan.

| Dominio                        | Documento propietario                                                   | Quién edita                      | Representación en v3        |
| ------------------------------ | ----------------------------------------------------------------------- | -------------------------------- | --------------------------- |
| Visión y propuesta de valor    | `docs/00_PRODUCT_VISION.md`                                             | Responsable de producto          | Resumen + enlace            |
| Alcance del MVP                | `docs/01_PRD.md`                                                        | Responsable de producto          | Enlace + límites clave      |
| Personas y roles de usuario    | `docs/02_USER_PERSONAS.md`                                              | Responsable de producto          | Enlace                      |
| Roadmap y etapas               | `docs/03_ROADMAP.md`                                                    | Responsable de producto          | Enlace                      |
| Reglas de negocio y fiscales   | `docs/04_BUSINESS_RULES.md`                                             | Responsable de producto          | Índice de familias `BR-*`   |
| Dominio y Bounded Contexts     | `docs/05_SYSTEM_DOMAIN_MODEL.md`                                        | Arquitecto                       | Diagrama de contextos       |
| Flujos de sistema              | `docs/06_SYSTEM_WORKFLOWS.md`                                           | Arquitecto                       | Enlace                      |
| Arquitectura de software       | `docs/07_SOFTWARE_ARCHITECTURE.md`                                      | Arquitecto                       | Resumen de módulos + enlace |
| Contratos de API               | `docs/08_API_DESIGN.md`                                                 | Arquitecto                       | Convenciones + enlace       |
| Modelo de datos                | `docs/09_DATABASE_DESIGN.md` + `packages/database/prisma/schema.prisma` | Arquitecto de datos              | Entidades núcleo + enlace   |
| Arquitectura de IA             | `docs/10_AI_ARCHITECTURE.md`                                            | Ingeniero de IA                  | Enlace                      |
| Seguridad y multiempresa       | `docs/11_SECURITY_ARCHITECTURE.md`                                      | Ingeniero de seguridad           | Invariantes + enlace        |
| Frontend y diseño              | `docs/12`–`docs/19`                                                     | Frontend / UX                    | Enlace                      |
| RAG                            | `docs/29_RAG_ARCHITECTURE.md`                                           | Ingeniero de RAG                 | Enlace                      |
| Pruebas y calidad              | `docs/23_TESTING_AND_QA_PLAN.md`, `docs/30_TESTING_STRATEGY.md`         | Ingeniero de pruebas             | Enlace                      |
| Cumplimiento legal             | `docs/27_LEGAL_COMPLIANCE.md`                                           | Responsable de producto          | Enlace                      |
| Decisiones arquitectónicas     | `brain/DECISIONS.md` (+ `brain/DECISION_INDEX.md`)                      | Arquitecto, ratifica producto    | Índice `D-NNN` + estado     |
| Preguntas abiertas             | `brain/QUESTIONS.md`                                                    | Cualquiera; resuelve producto    | Índice `Q-NNN`              |
| Riesgos                        | `brain/RISKS.md`                                                        | Cualquiera; acepta producto      | Índice `R-NNN`              |
| Estado de ejecución de una EWO | `docs/engineering/EWO-NNN_IMPLEMENTATION_CHECKLIST.md`                  | Claude Code, certifica Codex     | Enlace + estado de sprint   |
| Veredictos de auditoría        | `docs/engineering/audits/*_FINAL_AUDIT.md`                              | Claude Code redacta, Codex dicta | Índice de auditorías        |
| Historial                      | `CHANGELOG.md`                                                          | Quien haga el cambio             | Solo hitos mayores          |
| Estado vivo                    | `AI_CONTEXT.md`                                                         | Quien cierre la sesión           | **Nunca se copia**          |
| Convenciones documentales      | `DOCUMENTATION_STYLE_GUIDE.md`                                          | Arquitecto documental            | Enlace                      |
| Protocolo de roles de IA       | `AI_PLAYBOOK.md`                                                        | Responsable de producto          | Resumen de una línea/rol    |

## 8. Matriz de fuentes de verdad

Tabla operativa para decidir, ante cualquier dato, si puede vivir en v3 y cómo.

| Tipo de conocimiento            | Fuente primaria                                | Fuente secundaria                        | Documento propietario              | ¿Duplicable en v3? | Forma de representación en v3                       | Regla de actualización                              | Estado de autoridad     |
| ------------------------------- | ---------------------------------------------- | ---------------------------------------- | ---------------------------------- | ------------------ | --------------------------------------------------- | --------------------------------------------------- | ----------------------- |
| Comportamiento real del sistema | Código, `schema.prisma`, migraciones aplicadas | Pruebas en verde                         | El propio código                   | **No**             | Descripción conceptual, sin fragmentos de código    | Nunca en v3; cambia con el commit                   | **Canónica (nivel 1)**  |
| Veredicto de auditoría          | `docs/engineering/audits/*_FINAL_AUDIT.md`     | Checklist de la EWO                      | Archivo de auditoría               | **No**             | Índice: tarea → veredicto → enlace                  | Al cerrar cada auditoría                            | **Canónica (nivel 2)**  |
| Decisión arquitectónica         | `brain/DECISIONS.md`                           | `brain/DECISION_INDEX.md`                | `brain/DECISIONS.md`               | **Parcial**        | ID + título + estado + **huella de contrato** (§21) | Al ratificar o cerrar la decisión                   | **Canónica (nivel 3)**  |
| Alcance del MVP                 | `docs/01_PRD.md`                               | `docs/03_ROADMAP.md`                     | `docs/01_PRD.md`                   | **Parcial**        | Lista corta de «dentro/fuera», sin justificación    | Solo si cambia el PRD                               | Canónica (nivel 4)      |
| Regla de negocio / fiscal       | `docs/04_BUSINESS_RULES.md`                    | Addendum de EWO                          | `docs/04_BUSINESS_RULES.md`        | **No**             | Índice de familias `BR-*` y su alcance              | Nunca en v3                                         | Canónica (nivel 5)      |
| Especificación de dominio       | `docs/05`–`docs/30`                            | Addenda de EWO                           | El `docs/NN` correspondiente       | **No**             | Una línea de propósito + enlace                     | Nunca en v3                                         | Canónica (nivel 6)      |
| Invariante de seguridad         | `docs/11_SECURITY_ARCHITECTURE.md`             | `docs/04_BUSINESS_RULES.md` (`BR-GLB-*`) | `docs/11_SECURITY_ARCHITECTURE.md` | **Parcial**        | Enunciado del invariante, sin implementación        | Solo si cambia el invariante                        | Canónica (nivel 5–6)    |
| Estado de tarea de EWO          | Checklist de la EWO                            | Auditoría final                          | Checklist de la EWO                | **No**             | Estado agregado por sprint, nunca por tarea         | Nunca en v3                                         | Derivada                |
| Estado vivo de sesión           | `AI_CONTEXT.md`                                | `DASHBOARD.md`                           | `AI_CONTEXT.md`                    | **No**             | Solo un enlace                                      | Nunca en v3                                         | Volátil (nivel 8)       |
| Pregunta abierta                | `brain/QUESTIONS.md`                           | —                                        | `brain/QUESTIONS.md`               | **Parcial**        | ID + qué bloquea, sin análisis                      | Al abrirse o resolverse                             | Canónica del bloqueo    |
| Riesgo                          | `brain/RISKS.md`                               | —                                        | `brain/RISKS.md`                   | **Parcial**        | ID + enunciado de una línea                         | Al abrirse, mitigarse o aceptarse                   | Canónica del riesgo     |
| Historial cronológico           | `CHANGELOG.md`                                 | Git (`git log`)                          | `CHANGELOG.md`                     | **No**             | Solo hitos mayores, con enlace                      | Al cerrar un hito mayor                             | Canónica del historial  |
| Índice de archivos              | `PROJECT_INDEX.md`                             | —                                        | `PROJECT_INDEX.md`                 | **No**             | Solo un enlace                                      | Nunca en v3                                         | Derivada                |
| Convención documental           | `DOCUMENTATION_STYLE_GUIDE.md`                 | Este documento                           | `DOCUMENTATION_STYLE_GUIDE.md`     | **Parcial**        | Las reglas que v3 debe hacer cumplir                | Cuando la convención exista en 2+ documentos reales | Canónica de la forma    |
| Protocolo de roles de IA        | `AI_PLAYBOOK.md`                               | `CLAUDE.md`                              | `AI_PLAYBOOK.md`                   | **Parcial**        | Una línea por rol                                   | Al cambiar el protocolo                             | Canónica del proceso    |
| Propuesta no versionada         | `docs/AI_OS/`, `docs/frontend/`, working tree  | —                                        | **Ninguno**                        | **No**             | Solo mención como propuesta pendiente, si acaso     | No aplica hasta versionarse y auditarse             | **Sin autoridad (§25)** |

## 9. Naturaleza del contenido — ocho categorías

Toda afirmación de v3 debe ser clasificable en **exactamente una** de estas ocho categorías, y debe marcarse cuando no sea evidente por contexto. Mezclarlas es el defecto documental que esta especificación existe para prevenir.

| #   | Categoría                  | Qué es                                                 | Vida útil                    | Marca en v3                       |
| --- | -------------------------- | ------------------------------------------------------ | ---------------------------- | --------------------------------- |
| 1   | **Estado vivo**            | Dónde está el trabajo _hoy_                            | Horas o días                 | **Prohibido en v3** — solo enlace |
| 2   | **Especificación**         | Cómo _debe_ comportarse el sistema                     | Hasta que cambie el diseño   | Enlace al `docs/NN` propietario   |
| 3   | **Decisión**               | Qué se eligió, por qué, y qué queda prohibido          | Permanente salvo sustitución | `D-NNN` + estado + huella (§21)   |
| 4   | **Evidencia implementada** | Lo que el código realmente hace hoy                    | Hasta el siguiente commit    | Descripción conceptual + ruta     |
| 5   | **Auditoría**              | Certificación independiente de que la evidencia cumple | Permanente (es un hecho)     | Tarea → veredicto → enlace        |
| 6   | **Historial**              | Qué pasó y cuándo                                      | Permanente                   | Solo hitos mayores + enlace       |
| 7   | **Propuesta**              | Lo que alguien sugiere pero nadie ratificó             | Hasta ratificarse o morir    | Etiqueta `PROPUESTA` explícita    |
| 8   | **Material no versionado** | Lo que existe en disco pero no en Git                  | Indefinida, sin garantía     | **Sin autoridad** (§25)           |

> **Regla dura.** Si al escribir una frase no puedes decir a cuál de las ocho pertenece, la frase no está lista para entrar en v3.

## 10. Taxonomía obligatoria

Vocabulario cerrado de artefactos. Todo lo que v3 nombre debe encajar en uno de estos trece tipos. **No se inventa un decimocuarto tipo sin registrar antes una decisión** en `brain/DECISIONS.md`.

| Tipo               | Definición                                                                                 | Dónde vive                                     | Ejemplo real en el snapshot                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------ | ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Core Knowledge** | Conocimiento normativo del proyecto que no depende de una implementación concreta          | `docs/*`, `brain/*`                            | `docs/04_BUSINESS_RULES.md` (familias `BR-*`)                                                       |
| **Skill**          | Procedimiento reutilizable que una IA invoca para ejecutar una clase de tarea del proyecto | `.claude/skills/<nombre>/SKILL.md`             | `contaia-fiscal-safety` — **no versionado** (§25)                                                   |
| **Plugin**         | Extensión empaquetada que agrega capacidades al entorno de trabajo, no al producto         | Configuración del entorno                      | **Sin instancia propia del proyecto** en el snapshot                                                |
| **Workflow**       | Secuencia definida de pasos con estados y puntos de control                                | `docs/06_SYSTEM_WORKFLOWS.md`; ciclo de EWO    | Ciclo `BLOCKED → READY_FOR_AUDIT → PASSED`                                                          |
| **Agente**         | Ejecutor con rol, autoridad y límites declarados                                           | `AI_PLAYBOOK.md`; `docs/10_AI_ARCHITECTURE.md` | Claude Code (implementa), Codex (audita `READ ONLY`)                                                |
| **Servicio**       | Unidad de lógica de negocio con dependencias inyectadas                                    | `apps/api/src/modules/<módulo>/`               | `PersistCfdiAggregateService` (`E5-S2-T06`, `PASSED`)                                               |
| **Librería**       | Paquete compartido sin lógica de negocio propia                                            | `packages/`                                    | `packages/ui`, `packages/validation`, `packages/types`                                              |
| **Motor**          | Componente que transforma una entrada en una salida estructurada, sin estado de negocio    | `apps/api/src/modules/`                        | Extractor CFDI 4.0 (`xml-processing`): `preValidateXmlBuffer` → `validateXml` → `detectCfdiVersion` |
| **Módulo**         | Frontera de código que corresponde a un Bounded Context                                    | `apps/api/src/modules/`                        | `cfdi`, `documents`, `jobs`, `storage`, `xml-processing` (11 en total)                              |
| **Tool**           | Capacidad discreta invocable por un agente, con contrato de entrada/salida                 | Entorno de ejecución de la IA                  | **Sin instancia propia del proyecto** en el snapshot                                                |
| **Decision**       | Elección ratificada que restringe el trabajo futuro                                        | `brain/DECISIONS.md`                           | `D-009` — `issuedAtLocal: string` (§21)                                                             |
| **Convención**     | Regla de forma, no de comportamiento                                                       | `DOCUMENTATION_STYLE_GUIDE.md`                 | Nomenclatura `docs/NN_TOPIC_NAME.md`                                                                |
| **Documento**      | Unidad de conocimiento versionada con Control del documento                                | Todo el repositorio                            | Los 86 `.md` versionados del snapshot                                                               |

> Las filas marcadas **«sin instancia propia del proyecto»** se declaran así deliberadamente: el tipo se reserva en la taxonomía, pero **no se inventa un ejemplo** que el repositorio no contiene (`CLAUDE.md` regla 5).

## 11. Estados documentales y técnicos permitidos

v3 **hereda** el vocabulario de `DOCUMENTATION_STYLE_GUIDE.md` §3 y no lo amplía. Reproducido aquí como contrato de validación:

| Familia                     | Valores permitidos                                                                       | Dónde aplica                                    |
| --------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **Documento**               | `Borrador` · `Draft vX.0` · `Vigente` · `Marcador vacío / reservado`                     | Control del documento de cualquier `docs/*`     |
| **Decisión arquitectónica** | `PROPUESTA — PENDIENTE DE RATIFICACIÓN` · `Aprobada y vigente` · `ACEPTADA` · `Aplicada` | `brain/DECISIONS.md`, `brain/DECISION_INDEX.md` |
| **Tarea de EWO**            | `BLOCKED` · `HABILITADA / NO INICIADA` · `READY_FOR_AUDIT` · `PASSED` · `CORREGIDO`      | Checklist de cada EWO                           |
| **Auditoría**               | `PASSED` · `FAILED` · `CHANGES_REQUESTED`                                                | `docs/engineering/audits/*_FINAL_AUDIT.md`      |
| **Hallazgo de auditoría**   | `RESOLVED` · abierto con severidad (`ALTO` · `MEDIO` · `BAJO`)                           | Auditorías y checklists                         |
| **Pregunta abierta**        | `Abierta` · `Resuelta`                                                                   | `brain/QUESTIONS.md`                            |
| **Riesgo**                  | Libre, siempre con Probabilidad + Impacto + Estado en columnas separadas                 | `brain/RISKS.md`                                |
| **Sprint / Bloque**         | `NOT_STARTED` · `IN_PROGRESS` · `COMPLETADO`                                             | Checklist de la EWO                             |

**Regla de no mezcla:** un artefacto nunca toma un valor de otra familia. Una decisión no es `PASSED`; una tarea no es `Vigente`. Cuando D-009 —una decisión— requirió certificación de auditoría, el registro correcto fue **componer** ambas familias explícitamente (`APROBADA · IMPLEMENTADA · PASSED`), no reemplazar una por otra.

## 12. Reglas para evitar duplicación

1. **Un hecho, un propietario.** Si el dato tiene documento propietario en §7, v3 lo enlaza. No lo repite.
2. **Regla del párrafo único.** Copiar más de un párrafo de otro documento es señal de que debió enlazarse (`DOCUMENTATION_STYLE_GUIDE.md` §5).
3. **Huella, no copia.** Cuando v3 necesite hacer verificable un contrato crítico, incluye su **huella mínima**: los valores exactos que un revisor necesita para detectar una violación, y nada más (§21).
4. **Prohibida la reformulación.** Reescribir con otras palabras un contenido normativo es peor que copiarlo: crea una segunda versión que diverge en silencio y no se detecta con búsqueda de texto.
5. **Sin tablas de estado espejo.** v3 no mantiene copia del estado de tareas, decisiones o riesgos: mantiene el **índice** (ID + una línea + enlace).
6. **Test de duplicación.** Antes de aceptar un bloque en v3: _si el documento propietario cambiara mañana, ¿este bloque quedaría mintiendo?_ Si la respuesta es sí, el bloque sobra.

## 13. Reglas de referencias cruzadas

1. **Citar por ruta real verificada**, nunca por número asumido. El proyecto ya sufrió colisiones de numeración y renombres.
2. **Preferir título o ancla sobre número de sección.** Los números no son estables entre versiones; `MASTER_CONTEXT.md` se renumeró dos veces el 2026-07-30 y dejó ~45 referencias obsoletas.
3. **Numeración interna estable sí es citable** cuando su documento fuente la declara «no renumerar».
4. **Toda referencia externa a v3 debe apuntar a un ancla estable** (§19): las partes de v3 se identifican por `id` inmutable, no por su posición.
5. **Enlaces relativos siempre**, para que funcionen en Git, en el IDE y en cualquier render.
6. **Referencia a evidencia = ruta + commit.** Al citar comportamiento implementado, incluir el HEAD que lo respalda: sin él, la afirmación no es verificable.
7. **Verificación obligatoria antes de publicar.** Ningún enlace se escribe de memoria; se confirma contra el árbol real.

## 14. Reglas de versionado

- **`v3.0`** = primera versión estable de `MASTER_CONTEXT_v3.md`, tras aprobación de esta especificación.
- **Incremento mayor (`v4.0`)** solo por rediseño estructural —cambio del número o naturaleza de las partes—, nunca por edición de contenido.
- **Incremento menor (`v3.1`, `v3.2`)** por cambios de contenido que no alteren la arquitectura de 20 partes.
- **Todo rediseño estructural** registra dentro del propio documento una sección «Qué cambió», con lo movido, consolidado y eliminado (`DOCUMENTATION_STYLE_GUIDE.md` §9).
- **La convivencia v2.1 ↔ v3 es explícita y temporal.** Mientras ambos existan, `MASTER_CONTEXT.md` debe declarar en su cabecera que ha sido sustituido y por cuál documento. Dos puertas de entrada sin jerarquía declarada es peor que una desactualizada.
- **El identificador de versión vive en el Control del documento**, no en el nombre de archivo, salvo el `v3` ya comprometido en el nombre del sucesor.

## 15. Reglas de corrección histórica

Regla general: **corregir el hecho, preservar el rastro**.

1. **Nunca se reescribe historia en silencio.** Toda corrección de un dato ya publicado deja constancia de qué decía antes, qué dice ahora y en qué evidencia se basa el cambio.
2. **Toda corrección se registra en `CHANGELOG.md`**, sin excepción.
3. **Clasificar la corrección** antes de aplicarla:
   - **Ajuste cronológico** — cambia una fecha, no un hecho técnico.
   - **Corrección factual** — el hecho documentado era falso.
   - **Corrección de alcance** — el hecho era cierto pero se le atribuía más autoridad de la que tenía.
   - **Sustitución por decisión** — un `D-NNN` posterior invalidó el contenido (§16).
4. **Un artefacto aplicado e inmutable nunca se renombra para «cuadrar» la documentación.** Se corrige la prosa y se explica la discrepancia.
5. **La evidencia manda sobre la prosa.** Cuando documentación y evidencia discrepan, se corrige la documentación.

> **Precedente vigente (2026-08-03).** La fecha de implementación de `D-009` se registró como `2026-08-04` tomándola del nombre de la migración `20260804013104_…`, que Prisma genera en **UTC**; en hora local del repositorio (`-06:00`) equivale a `2026-08-03 19:31:04`, once minutos antes del commit `6934b26`. Se normalizó a `2026-08-03` en los cuatro documentos afectados; **el nombre de la migración no se tocó** (regla 4, principio de `D-008`). Registrado en `brain/DECISIONS.md` D-009 y en `CHANGELOG.md`. Es el caso de referencia porque el error fue exactamente el modo de falla que `D-009` existe para prohibir: **tomar un instante UTC por una fecha local**.

## 16. Reglas para contenido superado

1. **Superado ≠ borrado.** El contenido que deja de ser cierto se marca, no se elimina, cuando explica por qué el sistema es como es.
2. **Marca explícita y uniforme:** `_(Estado histórico previo, [fecha]: … — superado por [qué lo sustituye].)_`
3. **Lo superado nunca queda ambiguo.** Debe ser imposible leer una frase superada como vigente. En particular, un estado ya cerrado (`READY_FOR_AUDIT` tras un `PASSED`) solo puede aparecer en pasado y acompañado de su desenlace.
4. **Lo superado va al final de su bloque**, nunca intercalado en la lectura principal.
5. **Poda:** el contenido superado que ya no explica ninguna decisión vigente se retira de v3 y queda únicamente en `CHANGELOG.md` y en Git.
6. **Ninguna sección de v3 se elimina sin dejar constancia** en «Qué cambió» y en `CHANGELOG.md`.

## 17. Reglas de actualización

| Disparador                            | Qué se actualiza en v3                                    | Quién         |
| ------------------------------------- | --------------------------------------------------------- | ------------- |
| Nueva decisión ratificada (`D-NNN`)   | Índice de decisiones; huella si es contrato no negociable | Claude Code   |
| Auditoría cerrada (`PASSED`/`FAILED`) | Índice de auditorías                                      | Claude Code   |
| Cierre de Sprint o de EWO             | Estado agregado + fila de hito mayor                      | Claude Code   |
| Nueva pregunta abierta o riesgo       | Índice de `Q-NNN` / `R-NNN`                               | Quien lo abra |
| Documento nuevo en `docs/`            | Matriz de propiedad (§7) y de fuentes (§8)                | Arquitecto    |
| Cambio de convención documental       | Sección de convenciones + `DOCUMENTATION_STYLE_GUIDE.md`  | Arquitecto    |
| Avance de tarea individual            | **Nada.** Vive en `AI_CONTEXT.md` y en el checklist       | —             |

**Reglas de proceso:**

- **Edición mecánica, no reescritura.** Actualizar v3 es cambiar celdas de tabla e índices; si una actualización rutinaria exige reescribir prosa, la estructura está mal y eso es un defecto a reportar.
- **Nunca se autocertifica.** v3 no puede declarar `PASSED` nada; solo refleja veredictos ya emitidos por auditoría independiente (`AI_CONTEXT.md`, reglas de sesión).
- **Actualización en la misma sesión del hecho que la motiva.** Un índice desactualizado es peor que ausente, porque se cree.

## 18. Estrategia RAG

`MASTER_CONTEXT_v3.md` se diseña para ser recuperado por fragmentos. Contrato de recuperación:

1. **La unidad de recuperación es la Parte** (§20). Cada una de las 20 partes es autocontenida: se entiende sin las otras 19.
2. **Sin anáforas entre partes.** Prohibido «como se dijo arriba» o «esto» refiriendo a otra parte. Un fragmento recuperado aislado no tiene «arriba».
3. **Cada parte se autoidentifica.** Empieza nombrando su tema y su alcance, de modo que el fragmento sea atribuible fuera de contexto.
4. **Cada parte declara su nivel de autoridad** (§6) y su categoría (§9) en la metadata (§19). Un fragmento sin nivel de autoridad puede citarse con más peso del que tiene: ese es el fallo de recuperación más caro.
5. **Tamaño objetivo por parte:** 200–800 palabras. Por debajo, el fragmento carece de contexto suficiente; por encima, mezcla temas y contamina la recuperación.
6. **Las tablas no se parten.** Una tabla es una unidad semántica; si excede el tamaño objetivo, se divide por criterio temático, nunca por número de filas.
7. **Anclas estables.** El `id` de cada parte es inmutable de por vida (§19): las citas externas sobreviven a cualquier reorganización, que es precisamente lo que la renumeración de 2026-07-30 rompió.
8. **Los enlaces sobreviven al fragmento.** Toda referencia se escribe como ruta relativa completa, nunca como «ver la sección siguiente».
9. **Sin contenido volátil.** Como v3 no contiene estado vivo (§4), un fragmento indexado no caduca en horas — condición necesaria para que un índice RAG valga la pena.
10. **Coherencia con `docs/29_RAG_ARCHITECTURE.md`.** Esa es la arquitectura RAG **del producto**; esta sección solo especifica la indexabilidad **de este documento**. Si el proyecto adopta un RAG documental interno, `docs/29` manda sobre la implementación y esta sección aporta el contrato del contenido.

## 19. Metadata estándar por sección

Cada una de las 20 partes abre con un bloque de metadata uniforme. Formato: tabla Markdown de una fila —legible para humanos, parseable, y sin frontmatter YAML repetido que rompa el render.

| Campo         | Obligatorio | Valores                                             | Para qué sirve                                   |
| ------------- | ----------- | --------------------------------------------------- | ------------------------------------------------ |
| `id`          | Sí          | `MC3-P01` … `MC3-P20` — **inmutable de por vida**   | Ancla de citación estable                        |
| `titulo`      | Sí          | Texto corto                                         | Identificación humana                            |
| `categoria`   | Sí          | Una de las ocho de §9                               | Impide leer una propuesta como norma             |
| `autoridad`   | Sí          | Nivel 1–9 de §6                                     | Peso de la afirmación al recuperarse aislada     |
| `propietario` | Sí          | Ruta del documento propietario, o `este documento`  | A dónde ir por la verdad completa                |
| `actualiza`   | Sí          | Disparador de §17                                   | Cuándo debe revisarse                            |
| `estabilidad` | Sí          | `estable` · `evolutiva` · `volátil`                 | Frecuencia esperada de cambio                    |
| `depende_de`  | No          | Lista de `id` de otras partes                       | Recuperación conjunta cuando el sentido lo exige |
| `version`     | Sí          | Versión de v3 en que la parte cambió por última vez | Detección de fragmentos rancios en el índice     |

Ejemplo de encabezado de parte (formato, no contenido definitivo):

```markdown
### MC3-P15 — Contratos no negociables

| id        | categoria | autoridad | propietario          | actualiza                 | estabilidad | version |
| --------- | --------- | --------- | -------------------- | ------------------------- | ----------- | ------- |
| `MC3-P15` | Decisión  | Nivel 3   | `brain/DECISIONS.md` | Nueva decisión ratificada | estable     | 3.0     |
```

## 20. Arquitectura de 20 partes

Estructura obligatoria de `MASTER_CONTEXT_v3.md`. El **orden es normativo** (va de lo general a lo específico y termina en gobierno) y el **`id` es inmutable**: si una parte se retira, su `id` **se jubila y nunca se reutiliza** —misma regla que los `D-NNN`.

| `id`      | Parte                                       | Categoría (§9) | Autoridad (§6) | Propietario del contenido                                   | Estabilidad |
| --------- | ------------------------------------------- | -------------- | -------------- | ----------------------------------------------------------- | ----------- |
| `MC3-P01` | Identidad y control del documento           | Especificación | 7              | Este documento                                              | estable     |
| `MC3-P02` | ContaIA en 60 segundos                      | Especificación | 7              | `docs/00_PRODUCT_VISION.md`                                 | estable     |
| `MC3-P03` | Cómo navegar el ecosistema documental       | Convención     | 7              | Este documento + `PROJECT_INDEX.md`                         | evolutiva   |
| `MC3-P04` | Jerarquía de autoridad y fuentes de verdad  | Convención     | 7              | Este documento                                              | estable     |
| `MC3-P05` | Qué es ContaIA — producto y alcance del MVP | Especificación | 4              | `docs/01_PRD.md`                                            | evolutiva   |
| `MC3-P06` | Audiencia y modos de lectura                | Convención     | 7              | Este documento                                              | estable     |
| `MC3-P07` | Principios obligatorios                     | Decisión       | 3              | `brain/DECISIONS.md` + `CLAUDE.md`                          | estable     |
| `MC3-P08` | Dominio y Bounded Contexts                  | Especificación | 6              | `docs/05_SYSTEM_DOMAIN_MODEL.md`                            | estable     |
| `MC3-P09` | Arquitectura de software y stack            | Especificación | 6              | `docs/07_SOFTWARE_ARCHITECTURE.md`                          | evolutiva   |
| `MC3-P10` | Modelo de datos y persistencia              | Especificación | 6              | `docs/09_DATABASE_DESIGN.md` + `schema.prisma`              | evolutiva   |
| `MC3-P11` | API y convenciones de interfaz              | Especificación | 6              | `docs/08_API_DESIGN.md`                                     | evolutiva   |
| `MC3-P12` | Inteligencia artificial y RAG               | Especificación | 6              | `docs/10_AI_ARCHITECTURE.md`, `docs/29_RAG_ARCHITECTURE.md` | evolutiva   |
| `MC3-P13` | Seguridad, multiempresa y cumplimiento      | Especificación | 5–6            | `docs/11_SECURITY_ARCHITECTURE.md`                          | estable     |
| `MC3-P14` | Reglas de negocio y fiscalidad mexicana     | Especificación | 5              | `docs/04_BUSINESS_RULES.md`                                 | estable     |
| `MC3-P15` | **Contratos no negociables**                | Decisión       | 3              | `brain/DECISIONS.md`                                        | estable     |
| `MC3-P16` | Decisiones arquitectónicas — índice         | Decisión       | 3              | `brain/DECISIONS.md`                                        | evolutiva   |
| `MC3-P17` | Preguntas abiertas y riesgos — índice       | Especificación | 6              | `brain/QUESTIONS.md`, `brain/RISKS.md`                      | evolutiva   |
| `MC3-P18` | Engineering Workflow, EWO y auditoría       | Convención     | 7              | `AI_PLAYBOOK.md` + checklists de EWO                        | estable     |
| `MC3-P19` | Taxonomía de artefactos del proyecto        | Convención     | 7              | Este documento                                              | evolutiva   |
| `MC3-P20` | Gobierno y mantenimiento de este documento  | Convención     | 7              | Este documento                                              | estable     |

**Invariantes de la arquitectura:**

- **Exactamente 20 partes.** Agregar una exige retirar otra o registrar una decisión que amplíe la estructura (implicaría `v4.0`, §14).
- **Ninguna parte contiene estado vivo** (§4).
- **Cada parte cabe en 200–800 palabras** (§18.5).
- **`MC3-P15` es la única parte que reproduce valores literales de contratos**, bajo las reglas de §21.

## 21. Contratos no negociables

Un **contrato no negociable** es una decisión ratificada cuya violación produce un defecto silencioso: el sistema sigue compilando, las pruebas pueden seguir pasando, y el daño solo se descubre en producción o en auditoría. Estos contratos merecen presencia literal en v3 —única excepción a §12— porque **enlazarlos no basta**: quien está a punto de violarlos no suele saber que debe consultarlos.

**Regla de representación — «huella, no copia».** De cada contrato, `MC3-P15` reproduce exclusivamente:

1. El **identificador** de la decisión propietaria (`D-NNN`).
2. El **valor exacto** que un revisor necesita para detectar la violación.
3. Las **prohibiciones explícitas**, en forma de lista de lo que está vedado.
4. Un **enlace al propietario** para el razonamiento completo.

Queda **fuera de la huella** (vive solo en `brain/DECISIONS.md`): contexto, alternativas consideradas y rechazadas, evidencia normativa, historial de ejecución y consecuencias. Reproducir eso sería la duplicación que §12 prohíbe.

### Ejemplo obligatorio — `D-009`

Formato exacto que `MC3-P15` debe usar. **Esta decisión no se modifica** por este documento; se reproduce su huella vigente:

| Campo                | Valor                                                                             |
| -------------------- | --------------------------------------------------------------------------------- |
| Decisión propietaria | [`D-009`](brain/DECISIONS.md) — `APROBADA · IMPLEMENTADA · PASSED`                |
| Contrato del parser  | `issuedAtLocal: string`                                                           |
| Formato obligatorio  | `YYYY-MM-DDTHH:mm:ss` (hora local del lugar de expedición)                        |
| Offset               | **Sin offset** — el valor XML no lo incorpora                                     |
| Sufijo `Z`           | **Prohibido** añadirlo                                                            |
| Conversión UTC       | **Prohibida**                                                                     |
| Persistencia         | `VARCHAR(19)` — `issuedAtLocal String @map("issued_at") @db.VarChar(19)`          |
| Auditoría            | [`D-009_FINAL_AUDIT.md`](docs/engineering/audits/D-009_FINAL_AUDIT.md) — `PASSED` |

**Prohibiciones explícitas heredadas de `D-009`:** `new Date(fecha)`, `Date.parse(fecha)`, añadir `Z` o cualquier offset, interpretar el valor como UTC, fijar `America/Mexico_City` o cualquier otra zona, usar la zona horaria del servidor, y cualquier conversión silenciosa de hora local a instante.

**Por qué merece huella literal y no solo enlace:** la violación es invisible en revisión de código —`new Date(fecha)` parece correcto y compila— y produce un instante distinto según la zona del host que ejecute el worker. El propio proyecto lo demostró dos veces: primero en el diagnóstico de `I-14`, y después en su propia documentación, al registrar como `2026-08-04` una fecha que en hora local era `2026-08-03` (§15).

**Criterio de admisión a `MC3-P15`.** Un contrato entra solo si cumple las tres condiciones: (a) proviene de una decisión ratificada; (b) su violación es silenciosa —no la detecta el compilador ni una prueba existente—; (c) el punto de violación está lejos del documento que lo explica. Al cierre de este snapshot, `D-009` es el único contrato del proyecto que cumple las tres; los demás `D-001`–`D-008` se representan como índice en `MC3-P16`, no como huella.

## 22. Criterios de aceptación

`MASTER_CONTEXT_v3.md` se considera terminado cuando **todos** se cumplen:

| #   | Criterio                                                                           | Verificación                                    |
| --- | ---------------------------------------------------------------------------------- | ----------------------------------------------- |
| 1   | Contiene exactamente 20 partes con los `id` de §20                                 | Conteo de encabezados                           |
| 2   | Cada parte tiene metadata completa según §19                                       | Revisión campo por campo                        |
| 3   | Ninguna parte contiene estado vivo                                                 | Búsqueda de fechas de sesión y estados de tarea |
| 4   | Ninguna parte copia más de un párrafo de otro documento                            | Comparación contra los propietarios de §7       |
| 5   | Todo enlace apunta a una ruta real y verificada                                    | Resolución de cada enlace contra el árbol       |
| 6   | Todo dato con propietario en §7 está enlazado, no duplicado                        | Test de duplicación de §12.6                    |
| 7   | `MC3-P15` contiene la huella de `D-009` con sus siete campos y las prohibiciones   | Comparación literal contra `brain/DECISIONS.md` |
| 8   | Ninguna afirmación proviene de material no versionado                              | Contraste contra §25                            |
| 9   | Ningún criterio fiscal carece de fuente validada                                   | Revisión contra `docs/04_BUSINESS_RULES.md`     |
| 10  | Toda parte cabe en 200–800 palabras                                                | Conteo por parte                                |
| 11  | Cada parte se entiende recuperada aislada, sin anáforas a otras partes             | Lectura aislada de las 20                       |
| 12  | El vocabulario de estados no mezcla familias                                       | Contraste contra §11                            |
| 13  | `MASTER_CONTEXT.md` declara en su cabecera que fue sustituido y por cuál documento | Inspección de la v2.1                           |
| 14  | `PROJECT_INDEX.md` lista v3 en «Contexto, estado, historial y gobierno documental» | Inspección del índice                           |
| 15  | El cambio está registrado en `CHANGELOG.md`                                        | Inspección del historial                        |
| 16  | Auditoría independiente `READ ONLY` con veredicto `PASSED`                         | `docs/engineering/audits/`                      |

> El criterio 16 no es negociable: v3 no puede autocertificarse (`AI_CONTEXT.md`, reglas de sesión no negociables).

## 23. Riesgos

| ID       | Riesgo                                                                                                              | Probabilidad | Impacto | Mitigación                                                                                   | Estado  |
| -------- | ------------------------------------------------------------------------------------------------------------------- | ------------ | ------- | -------------------------------------------------------------------------------------------- | ------- |
| `RV3-01` | **Doble puerta de entrada.** v2.1 y v3 coexisten sin jerarquía declarada y los lectores llegan a la desactualizada  | Alta         | Alto    | Criterio de aceptación 13: v2.1 declara su sustitución en cabecera antes de publicar v3      | Abierto |
| `RV3-02` | **Duplicación silenciosa.** v3 copia contenido que luego cambia en su propietario y queda mintiendo                 | Alta         | Alto    | §12 completo + test de duplicación + criterio 4                                              | Abierto |
| `RV3-03` | **Fragmento RAG citado sin su nivel de autoridad**, dando peso de norma a una orientación                           | Media        | Alto    | Metadata `autoridad` obligatoria en cada parte (§19) + §18.4                                 | Abierto |
| `RV3-04` | **Contaminación por material no versionado.** `docs/AI_OS/` se cita como canónico sin haber sido auditado           | Media        | Alto    | §25 + criterio de aceptación 8                                                               | Abierto |
| `RV3-05` | **Deriva de las 20 partes.** Crecen a 25 sin decisión, y se pierde la garantía de tamaño y recuperabilidad          | Media        | Medio   | Invariante de §20 + `v4.0` obligatorio para cambio estructural                               | Abierto |
| `RV3-06` | **Ranciedad del índice RAG.** Se reindexan fragmentos viejos y conviven con los nuevos                              | Media        | Medio   | Campo `version` por parte (§19) para detectar fragmentos rancios                             | Abierto |
| `RV3-07` | **Migración con pérdida.** Contenido de v2.1 que explica decisiones vigentes se pierde al no tener parte destino    | Media        | Alto    | Inventario de mapeo previo obligatorio (§24, fase 1) — ninguna sección sin destino explícito | Abierto |
| `RV3-08` | **Referencias externas rotas.** Las ~45 referencias que ya citan numeración obsoleta empeoran con un tercer esquema | Alta         | Medio   | `id` inmutables (§19) + conservar el mapeo histórico de v2.1 durante la convivencia          | Abierto |
| `RV3-09` | **Especificación aprobada y nunca ejecutada**, dejando una tercera fuente de gobierno documental sin producto       | Media        | Medio   | Fase 0 cerrada con decisión explícita de continuar o archivar                                | Abierto |

> Estos riesgos son **de la iniciativa v3**, no del producto. Si alguno se materializa y afecta al producto, se promueve a `brain/RISKS.md` con ID `R-NNN`.

## 24. Plan de migración desde `MASTER_CONTEXT.md`

Migración por fases, **sin borrado hasta la última**. `MASTER_CONTEXT.md` v2.1 tiene 18 secciones; v3 tiene 20 partes: **no hay correspondencia 1:1** y forzarla sería el error.

| Fase  | Nombre                        | Entregable                                                                                             | Puerta de salida                              |
| ----- | ----------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| **0** | **Especificación** _(actual)_ | Este documento                                                                                         | Aprobación del responsable de producto        |
| **1** | Inventario y mapeo            | Tabla sección de v2.1 → parte de v3, con destino `migrar` · `enlazar` · `retirar` · `promover a docs/` | Ninguna sección de v2.1 sin destino explícito |
| **2** | Redacción                     | `MASTER_CONTEXT_v3.md` completo, 20 partes con metadata                                                | Criterios 1–12 de §22 cumplidos               |
| **3** | Reconciliación de enlaces     | Actualización de referencias entrantes; `PROJECT_INDEX.md` incluye v3                                  | Criterios 13–15 de §22 cumplidos              |
| **4** | Auditoría independiente       | `READ ONLY` de Codex sobre HEAD exacto                                                                 | Veredicto `PASSED` (criterio 16)              |
| **5** | Cierre y convivencia          | v2.1 marcada como sustituida; entrada en `CHANGELOG.md`                                                | v3 es la puerta de entrada oficial            |

**Reglas de la migración:**

- **`MASTER_CONTEXT.md` no se elimina** al cerrar la fase 5. Se marca como sustituido y se conserva: contiene el mapeo de numeración histórico del que dependen ~45 referencias externas.
- **Ninguna fase modifica código, `schema.prisma`, migraciones ni pruebas.** Es una iniciativa exclusivamente documental.
- **Ninguna fase modifica una decisión `D-001`–`D-009`** ni el estado de ninguna tarea de EWO.
- **La fase 1 es la que decide el éxito.** Cualquier sección de v2.1 sin destino declarado es contenido que se perderá (`RV3-07`).
- **Contenido de v2.1 que sea especificación de dominio se promueve a su `docs/NN` propietario**, no se arrastra a v3 (§7).

## 25. Tratamiento de material no versionado

En el snapshot base existen **12 documentos no versionados** bajo `docs/` —`docs/AI_OS/` (11) y `docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md` (1)— además de **4 skills** bajo `.claude/skills/` (9 archivos) y varios cambios sin commitear en el árbol de trabajo.

**Regla marco:** lo no versionado **no tiene autoridad** (nivel 9 de §6). No es fuente de verdad, no se cita como norma, y no se convierte en canónico por el hecho de existir en disco ni por ser útil.

| Material                                        | Clasificación           | Qué puede hacer v3                                                         | Qué no puede hacer                                                        |
| ----------------------------------------------- | ----------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `docs/AI_OS/` (11 archivos)                     | Propuesta no versionada | Mencionar que existe una propuesta de capa de incorporación, sin adoptarla | Citarla como norma, derivar hechos de ella, o versionarla automáticamente |
| `docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md` | Propuesta no versionada | Mencionarlo como prototipo funcional propuesto                             | Tratarlo como especificación de UI (esa es `docs/16`–`docs/18`)           |
| `.claude/skills/` (4 skills, 9 archivos)        | Herramienta de entorno  | Reconocer el tipo `Skill` en la taxonomía (§10)                            | Presentar una skill concreta como parte del producto                      |
| Cambios sin commitear en el árbol               | Propuesta pendiente     | Nada                                                                       | Considerarlos estado del proyecto                                         |

**Vía de promoción a canónico** —única ruta admisible, y ninguna parte de ella la ejecuta esta Fase 0:

1. Decisión explícita del responsable de producto sobre qué documento entra y con qué alcance.
2. Asignación de propietario y ubicación conforme a `DOCUMENTATION_STYLE_GUIDE.md` §1.
3. Verificación de que no duplica un documento ya canónico (`docs/AI_OS/01_PROJECT_CONTEXT.md` y `docs/AI_OS/21_PROJECT_KNOWLEDGE.md` solapan por nombre con `MASTER_CONTEXT.md` y `PROJECT_INDEX.md`; el solapamiento real debe evaluarse antes de versionar, no después).
4. Commit versionado + entrada en `CHANGELOG.md`.
5. Auditoría independiente si sustituye o modifica contenido ya auditado.

> **Observación registrada, no resuelta.** La entrada «AI OS inicial» pendiente de commit en `CHANGELOG.md` describe `docs/AI_OS/` como **tres** documentos; el árbol contiene **once**. La discrepancia se deja constar aquí como insumo para el paso 1; resolverla no pertenece a esta Fase 0.

## 26. Relación con el resto del ecosistema

`MASTER_CONTEXT_v3.md` **enruta**; los demás **poseen**. Ninguna de estas relaciones es bidireccional: v3 nunca es propietario de lo que enlaza.

| Documento                                                      | Qué posee                                       | Qué hace v3 con él                                                                 | Qué v3 tiene prohibido                                     |
| -------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [`AI_CONTEXT.md`](AI_CONTEXT.md)                               | Estado vivo entre sesiones                      | Enlazarlo como «dónde está el trabajo hoy»                                         | Copiar cualquier valor suyo, ni siquiera «al momento de…»  |
| [`PROJECT_INDEX.md`](PROJECT_INDEX.md)                         | Índice exhaustivo de archivos                   | Enlazarlo para navegación completa; aparecer listado en él                         | Mantener su propio índice exhaustivo paralelo              |
| [`DASHBOARD.md`](DASHBOARD.md)                                 | Tablero ejecutivo por dominio                   | Enlazarlo como vista de estado agregado                                            | Replicar sus indicadores                                   |
| [`CHANGELOG.md`](CHANGELOG.md)                                 | Historial cronológico detallado                 | Enlazarlo; mantener a lo sumo una tabla de hitos mayores                           | Llevar bitácora propia (`DOCUMENTATION_STYLE_GUIDE.md` §4) |
| [`AI_PLAYBOOK.md`](AI_PLAYBOOK.md)                             | Roles y protocolo Claude Code / Codex / ChatGPT | Resumir en una línea por rol y enlazar                                             | Redefinir roles o alterar el protocolo de auditoría        |
| [`brain/DECISIONS.md`](brain/DECISIONS.md)                     | Texto completo de `D-001`–`D-009`               | Índice `D-NNN` + estado, y huella literal solo para contratos no negociables (§21) | Reproducir contexto, alternativas o consecuencias          |
| [`brain/QUESTIONS.md`](brain/QUESTIONS.md)                     | Preguntas abiertas (`Q-001` vigente)            | Índice: ID + qué bloquea                                                           | Responderlas o interpretarlas                              |
| [`brain/RISKS.md`](brain/RISKS.md)                             | Riesgos del producto                            | Índice: ID + enunciado de una línea                                                | Aceptar, cerrar o reclasificar un riesgo                   |
| [`DOCUMENTATION_STYLE_GUIDE.md`](DOCUMENTATION_STYLE_GUIDE.md) | Convenciones de forma                           | Acatarlo y hacerlo cumplir; enlazarlo                                              | Contradecirlo o crear un estándar paralelo                 |
| [`CLAUDE.md`](CLAUDE.md)                                       | Reglas obligatorias para Claude Code            | Enlazarlo como límite de actuación de la IA implementadora                         | Relajar ninguna de sus reglas                              |
| [`MASTER_CONTEXT.md`](MASTER_CONTEXT.md)                       | Contexto ejecutivo v2.1 y mapeo histórico       | Sustituirlo como puerta de entrada; conservarlo por el mapeo de numeración         | Eliminarlo (§24)                                           |

---

## Qué falta para cerrar la Fase 0

1. Aprobación de esta especificación por el responsable de producto.
2. Ejecución de la fase 1 (inventario y mapeo de las 18 secciones de v2.1 a las 20 partes de v3).
3. Decisión explícita sobre `docs/AI_OS/` conforme a §25 — **no es requisito** para redactar v3, pero sí para que v3 pueda mencionarlo de otro modo que como propuesta sin autoridad.

**Este documento no autoriza la creación de `MASTER_CONTEXT_v3.md`.** Esa autorización es un acto separado del responsable de producto.
