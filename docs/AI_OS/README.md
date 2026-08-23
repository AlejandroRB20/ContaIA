# AI OS de ContaIA

## Control del documento

| Campo                   | Valor                                                                                                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Versión                 | 0.3                                                                                                                                                                                                    |
| Estado                  | Borrador — preparado para auditoría independiente                                                                                                                                                      |
| Fecha de creación       | 2026-07-31                                                                                                                                                                                             |
| Última actualización    | 2026-07-31                                                                                                                                                                                             |
| Propietario lógico      | Responsable de producto y gobierno documental de ContaIA                                                                                                                                               |
| Documentos relacionados | [`AI_CONTEXT.md`](../../AI_CONTEXT.md), [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md), [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md), [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md) |

## 1. Propósito

El AI OS (Artificial Intelligence Operating System) es el punto de entrada documental para las inteligencias artificiales y colaboradores que trabajan en ContaIA. Define cómo encontrar contexto, aplicar reglas y conservar trazabilidad sin crear una segunda fuente de verdad.

Este directorio orienta; no sustituye el alcance del producto, las reglas de negocio, las decisiones arquitectónicas, el estado operativo ni los registros históricos.

## 2. Cómo navegar el AI OS

1. Lee [`00_AI_START_HERE.md`](00_AI_START_HERE.md) para conocer el protocolo de incorporación.
2. Identifica el estado vivo en [`AI_CONTEXT.md`](../../AI_CONTEXT.md).
3. Lee [`AI_MEMORY.md`](AI_MEMORY.md) y [`AI_RULES.md`](AI_RULES.md) para recuperar contexto y límites permanentes.
4. Usa este índice para elegir el documento del AI OS que corresponda a tu objetivo.
5. Lee [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md) antes de proponer cambios de producto, arquitectura o proceso.
6. Abre la fuente especializada mediante [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md); no infieras requisitos desde resúmenes ni artefactos históricos.

## 3. Orden de lectura obligatorio

| Situación                      | Lectura obligatoria                                                                                                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cualquier sesión de ingeniería | [`00_AI_START_HERE.md`](00_AI_START_HERE.md) → [`AI_CONTEXT.md`](../../AI_CONTEXT.md) → [`AI_MEMORY.md`](AI_MEMORY.md) → [`AI_RULES.md`](AI_RULES.md) → este `README.md`            |
| Primera sesión en el proyecto  | Orden anterior → [`18_QUICK_START_FOR_NEW_AI.md`](18_QUICK_START_FOR_NEW_AI.md) → [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md) → [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md) |
| Arquitectura o impacto técnico | Orden anterior → [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md) → [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md) → [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md)   |
| Implementación                 | Orden anterior → checklist de la EWO → reglas de negocio, decisión y Addendum aplicables → [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md)                                     |
| Auditoría                      | Work Order autorizada → checklist → criterios de aceptación → código y pruebas reales → [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                                                    |
| Cambio documental              | Este `README.md` → [`AI_RULES.md`](AI_RULES.md) → [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md) → documento dueño del contenido                              |

## 4. Estructura completa

Los enlaces se activan únicamente cuando el archivo existe. Las rutas sin enlace son parte de la estructura aprobada, aún pendientes de creación; se muestran como texto para preservar la integridad de enlaces del repositorio.

| Archivo                                                        | Responsabilidad única                                      | Fuente o complemento principal                                       |
| -------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| [`README.md`](README.md)                                       | Índice, navegación y gobierno del AI OS                    | Fuentes de autoridad de la sección 6                                 |
| [`00_AI_START_HERE.md`](00_AI_START_HERE.md)                   | Incorporación segura y lectura inicial                     | `AI_CONTEXT.md`, `AI_PLAYBOOK.md`                                    |
| [`AI_MEMORY.md`](AI_MEMORY.md)                                 | Memoria rápida fechada para incorporación                  | `AI_CONTEXT.md`, contexto y EWO activa                               |
| [`AI_RULES.md`](AI_RULES.md)                                   | Reglas permanentes de trabajo                              | Playbook, guía documental, decisiones y reglas de negocio            |
| [`01_PROJECT_CONTEXT.md`](01_PROJECT_CONTEXT.md)               | Contexto estable de producto y tecnología                  | PRD y arquitectura vigente                                           |
| `02_ARCHITECTURE_CONTEXT.md`                                   | Mapa de arquitectura para IA — pendiente de creación       | [`docs/07_SOFTWARE_ARCHITECTURE.md`](../07_SOFTWARE_ARCHITECTURE.md) |
| `03_AI_WORKFLOW.md`                                            | Mapa de handoffs entre roles de IA — pendiente de creación | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                             |
| [`04_AI_MODELS.md`](04_AI_MODELS.md)                           | Selección de modelos para colaboración                     | [`docs/10_AI_ARCHITECTURE.md`](../10_AI_ARCHITECTURE.md)             |
| `05_PROMPT_RULES.md`                                           | Reglas para Work Orders y prompts — pendiente de creación  | [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md)                 |
| `06_DECISIONS.md`                                              | Índice de decisiones para IA — pendiente de creación       | [`brain/DECISIONS.md`](../../brain/DECISIONS.md)                     |
| `07_PROJECT_STATUS.md`                                         | Consulta de estado — pendiente de creación                 | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                               |
| `08_CURRENT_SPRINT.md`                                         | Ruta al sprint vigente — pendiente de creación             | Checklist de EWO activo                                              |
| `09_GIT_RULES.md`                                              | Reglas Git — pendiente de creación                         | [`AI_RULES.md`](AI_RULES.md)                                         |
| `10_CHECKLISTS.md`                                             | Checklists reutilizables — pendiente de creación           | [`AI_RULES.md`](AI_RULES.md)                                         |
| `11_CHAT_HISTORY_SUMMARY.md`                                   | Hitos verificables — pendiente de creación                 | [`CHANGELOG.md`](../../CHANGELOG.md)                                 |
| `12_UPDATE_PROTOCOL.md`                                        | Protocolo documental — pendiente de creación               | [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md) |
| `13_AI_DECISION_LOG.md`                                        | Decisiones de gobierno — pendiente de creación             | [`brain/DECISIONS.md`](../../brain/DECISIONS.md)                     |
| `14_AI_LESSONS_LEARNED.md`                                     | Lecciones verificables — pendiente de creación             | [`brain/RISKS.md`](../../brain/RISKS.md)                             |
| `15_AI_VERSION_HISTORY.md`                                     | Versiones AI OS — pendiente de creación                    | [`CHANGELOG.md`](../../CHANGELOG.md)                                 |
| `16_ARCHITECTURE_DICTIONARY.md`                                | Diccionario técnico — pendiente de creación                | Arquitectura y modelo de dominio                                     |
| `17_GLOSSARY.md`                                               | Glosario AI OS — pendiente de creación                     | [`docs/28_GLOSSARY.md`](../28_GLOSSARY.md)                           |
| [`18_QUICK_START_FOR_NEW_AI.md`](18_QUICK_START_FOR_NEW_AI.md) | Ruta de lectura por rol                                    | `00_AI_START_HERE.md`, memoria, reglas e inventarios                 |
| [`19_PROJECT_INVENTORY.md`](19_PROJECT_INVENTORY.md)           | Inventario técnico oficial                                 | Árbol y estado de activos                                            |
| [`20_DEPENDENCY_GRAPH.md`](20_DEPENDENCY_GRAPH.md)             | Grafo de dependencias                                      | Módulos, infraestructura y documentos                                |
| [`21_PROJECT_KNOWLEDGE.md`](21_PROJECT_KNOWLEDGE.md)           | Enciclopedia técnica                                       | Módulos, contratos y estado                                          |
| [`22_AI_PROMPT_LIBRARY.md`](22_AI_PROMPT_LIBRARY.md)           | Plantillas oficiales de prompts                            | `04_AI_MODELS.md`, Playbook y AI Rules                               |
| [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                       | Protocolo canónico de roles, auditoría y cierre            | Vive en la raíz; no debe duplicarse dentro del AI OS                 |

## 5. Convenciones

- Cada archivo tiene una sola responsabilidad y una tabla de control documental.
- Toda afirmación que ya tenga fuente canónica se enlaza; no se copia.
- Los archivos de estado y sprint nunca contienen datos operativos repetidos: redirigen a `AI_CONTEXT.md` y al checklist de la EWO.
- Las decisiones arquitectónicas se registran primero en [`brain/DECISIONS.md`](../../brain/DECISIONS.md); las preguntas en [`brain/QUESTIONS.md`](../../brain/QUESTIONS.md) y los riesgos en [`brain/RISKS.md`](../../brain/RISKS.md).
- Las referencias cruzadas usan rutas reales y enlaces por título o ancla, no números de sección asumidos.
- La nomenclatura, los estados documentales, el versionado y el formato Markdown siguen [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md).

## 6. Reglas generales y fuentes de autoridad

| Necesidad                                        | Fuente autorizada                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Estado de trabajo, siguiente paso y tarea activa | [`AI_CONTEXT.md`](../../AI_CONTEXT.md)                                                      |
| Contexto ejecutivo y principios permanentes      | [`MASTER_CONTEXT.md`](../../MASTER_CONTEXT.md)                                              |
| Alcance de producto y MVP                        | [`docs/01_PRD.md`](../01_PRD.md)                                                            |
| Reglas de negocio y seguridad funcional          | [`docs/04_BUSINESS_RULES.md`](../04_BUSINESS_RULES.md)                                      |
| Arquitectura, API, datos, IA y seguridad         | [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md)                                                |
| Decisiones, preguntas y riesgos                  | [`brain/`](../../brain/)                                                                    |
| Protocolo entre IA                               | [`AI_PLAYBOOK.md`](../../AI_PLAYBOOK.md)                                                    |
| Estándar de documentación                        | [`DOCUMENTATION_STYLE_GUIDE.md`](../../DOCUMENTATION_STYLE_GUIDE.md)                        |
| Estado detallado de EWO-005                      | [`EWO-005_IMPLEMENTATION_CHECKLIST.md`](../engineering/EWO-005_IMPLEMENTATION_CHECKLIST.md) |
| Historial de cambios                             | [`CHANGELOG.md`](../../CHANGELOG.md)                                                        |

Si el AI OS contradice una fuente autorizada, prevalece la fuente autorizada. Ningún archivo del AI OS puede aprobar requisitos, criterios fiscales, decisiones o estados por sí mismo.

## 7. Referencias cruzadas obligatorias

- Un documento nuevo del AI OS debe enlazar a este índice y a su fuente canónica.
- Cuando se cree un archivo de estado, sprint, decisiones, historial o glosario, debe declarar explícitamente qué fuente conserva la autoridad.
- La creación, movimiento o retiro de un archivo AI OS exige actualizar este `README.md`, [`PROJECT_INDEX.md`](../../PROJECT_INDEX.md) y el registro correspondiente en [`CHANGELOG.md`](../../CHANGELOG.md), salvo que el alcance autorizado limite expresamente los archivos modificables.
- `AI_PLAYBOOK.md` es canónico en la raíz. No crear una copia local sin migración controlada o redirect.

## 8. Mantenimiento

Actualiza este índice únicamente cuando ocurra uno de estos eventos:

1. Se crea, mueve, retira o cambia la responsabilidad de un archivo del AI OS.
2. Cambia una fuente de autoridad o el orden obligatorio de lectura.
3. Se completa la migración o redirect del Playbook.

Antes de versionar el cambio, verifica que las rutas y anclas existan, que no haya estado operativo duplicado y que el documento nuevo cumpla la guía documental. El estado de una tarea, el sprint vigente, una auditoría o una decisión no se actualizan aquí: se actualizan exclusivamente en su fuente autorizada.
