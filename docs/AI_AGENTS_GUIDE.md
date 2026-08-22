# Guía breve — Agentes de Claude Code para ContaIA

> Estado: infraestructura inicial propuesta para revisión y versionado. No implementa funcionalidades de producción ni sustituye el protocolo de gobierno de ContaIA.

## Alcance y seguridad

Esta guía usa agentes nativos de Claude Code definidos en `.claude/agents/`, reglas compartidas en `.claude/rules/` y configuración en `.claude/settings.json`. La configuración instalada en el repositorio exige confirmación para commit, push, rebase, eliminación de worktrees y migraciones; bloquea merge, `reset --hard`, `clean` y el modo bypass. Los worktrees creados por Claude parten del `HEAD` actual, no de `main` por defecto.

No se requiere plugin ni skill adicional: esta primera versión usa capacidades nativas de Claude Code. Los archivos locales sin versionar son evidencia no canónica hasta su revisión y versionado.

Antes de encargar trabajo, el agente debe verificar rama, `HEAD`, `git status`, fuente documental y estado de la EWO. No debe modificar código, Prisma, migraciones, documentos canónicos o decisiones sin un encargo que lo autorice expresamente.

## Agentes disponibles

| Agente                       | Úsalo para                                             | No hace                                                            |
| ---------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| `contaia-orchestrator`       | Validar y coordinar una EWO autorizada                 | Editar, certificar `PASSED` o desplegar                            |
| `principal-architect`        | Revisar diseño, contratos, dependencias y decisiones   | Implementar o decidir por Alejandro                                |
| `backend-engineer`           | Construir una tarea NestJS/Prisma/BullMQ ya delimitada | Migrar, cambiar D-XXX o cerrar la tarea                            |
| `frontend-engineer`          | Construir una tarea React/Next.js ya delimitada        | Inventar rutas, permisos o contratos                               |
| `qa-engineer`                | Ejecutar revisión y pruebas independientes             | Corregir código o modificar pruebas                                |
| `security-reviewer`          | Revisar tenant isolation, RBAC, MFA, secretos y datos  | Explotar, editar o aceptar riesgos                                 |
| `documentation-engineer`     | Documentar evidencia autorizada                        | Convertir borradores en canon o cambiar estado vivo sin aprobación |
| `fiscal-accounting-reviewer` | Revisar impacto fiscal, contable y CFDI                | Inventar fuentes/reglas o certificar cumplimiento                  |

Los modelos están ajustados a costo: Haiku medio para documentación delimitada; Sonnet medio para orquestación, construcción y QA; Sonnet alto para arquitectura, seguridad y fiscalidad. Ningún agente usa Opus/Fable ni `xhigh`/`max` por defecto.

## Cómo invocarlos

Desde la raíz del repositorio, abre Claude Code:

```powershell
claude
```

En la conversación, usa un agente de forma explícita con `@`:

```text
@principal-architect Revisa READ ONLY la propuesta adjunta para E5-S3-T06. Verifica compatibilidad con D-002, D-006 y D-009. No edites archivos. Entrega hallazgos con severidad, ubicación, impacto y corrección mínima.
```

También puedes usar su sistema completo para una sesión:

```powershell
claude --agent contaia-orchestrator
```

Para un constructor, crea una sesión aislada y nómbrala por EWO/tarea:

```powershell
claude --worktree ewo-005-s3-t06-backend --agent backend-engineer
```

No abras dos constructores sobre los mismos archivos. Si los agentes se acaban de agregar mientras Claude Code ya estaba abierto, reinicia esa sesión para garantizar su detección.

## Pedir al orquestador ejecutar una EWO

Da siempre: identificador de EWO/tarea, objetivo, base Git esperada, archivos o módulos permitidos, exclusiones, criterios de aceptación, pruebas y quién aprobó el alcance.

Ejemplo real para el estado versionado actual:

```text
@contaia-orchestrator Prepara la ejecución controlada de EWO-005, E5-S3-T06. Antes de delegar verifica la rama, el HEAD, el estado Git y que T06 siga habilitada. Usa exclusivamente documentos canónicos y la decisión D-009. No edites nada todavía. Entrega el plan de delegación, riesgos, archivos previstos, pruebas y aprobaciones necesarias para Alejandro.
```

Cuando Alejandro haya autorizado la construcción, el encargo debe añadir límites explícitos, por ejemplo:

```text
@backend-engineer Implementa únicamente E5-S3-T06 en un worktree aislado desde el HEAD indicado por el orquestador. Archivos permitidos: [lista aprobada]. No cambies Prisma, migraciones, API fuera de la tarea, D-XXX ni documentos canónicos. Conserva `issuedAtLocal` como string con el contrato vigente. Ejecuta las pruebas aprobadas y entrega LISTO_PARA_QA, nunca PASSED.
```

## Flujo obligatorio y aprobaciones

```text
Alejandro define/autoriza alcance
  → Orquestador valida EWO, fuentes y base Git
  → Constructor en worktree aislado
  → QA READ ONLY
  → Arquitectura READ ONLY
  → Seguridad y fiscal/contable READ ONLY (cuando aplique)
  → Documentación con evidencia aprobada
  → PR preparada para revisión
  → Alejandro aprueba
  → Codex realiza auditoría independiente READ ONLY para certificar PASSED cuando aplique
```

Los agentes pueden verificar, construir dentro del alcance y preparar evidencia. Requieren aprobación de Alejandro antes de: cambios de alcance, D-XXX, documentos canónicos/estado vivo, Prisma o migraciones, contratos API, fiscalidad, seguridad/MFA/tenant isolation, nuevas dependencias, commit, push, PR, merge, despliegue, borrado y aceptación de riesgos relevantes.

## Detener, revisar y recuperar

1. Para detener trabajo de manera segura, escribe: `Detén el trabajo ahora. No edites más. Entrega git status, git diff y los bloqueos.`
2. Revisa sesiones de agentes en segundo plano con:

   ```powershell
   claude agents --cwd C:\Users\EliteBook\Desktop\contai\ContaIA --json
   ```

3. Revisa los worktrees sin borrar nada:

   ```powershell
   git worktree list
   git -C .claude/worktrees/ewo-005-s3-t06-backend status --short
   git -C .claude/worktrees/ewo-005-s3-t06-backend diff
   ```

4. Para continuar una sesión conservada, usa el identificador mostrado por Claude Code:

   ```powershell
   claude --resume <session-id>
   ```

5. No elimines un worktree con cambios. Primero entrega su ruta, rama, `git status` y `git diff`; la eliminación requiere confirmación humana y Claude Code pedirá permiso por la configuración del proyecto.

## Próximo paso recomendado

Alejandro debe revisar y versionar esta infraestructura como un cambio independiente. Después, abrir una sesión READ ONLY del orquestador para confirmar que `E5-S3-T06` siga siendo la siguiente tarea válida y preparar su Work Order; no iniciar construcción hasta aprobar ese encargo.
