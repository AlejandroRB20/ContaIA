# Registro de Cambios

## Propósito

Historial de cambios relevantes del proyecto.

## Estado

Borrador

## Fecha de creación

2026-07-18

> Nota: Este documento aún no debe usarse para programar. Es un marcador de estructura inicial.

## 2026-08-22 — Reconciliación de rutas CFDI con D-012 (EWO-SEC-NAV-001 T04)

`brain/DECISIONS.md` ya registraba `D-012` como `IMPLEMENTADA · PASSED`, pero la documentación de rutas en esta rama no reflejaba su contrato vinculante. Se corrige para que `origin/main` converja con la decisión ya aprobada:

- `docs/14_INFORMATION_ARCHITECTURE.md` `ROUTE-0019`: de `/{companyId}/fiscal/cfdi/{cfdiId}` a `/{companyId}/documentos/{documentId}/cfdi` — `documentId` como identidad pública de navegación, `cfdiId` solo interno, `folioFiscal` fuera de toda URL.
- `docs/engineering/EWO-005_DOCUMENTS_FISCAL_PLAN.md` §2.3: fila de listado corregida a `/{companyId}/fiscal/cfdi` (alineada con `ROUTE-0018`); fila de detalle corregida a `/{companyId}/documentos/{documentId}/cfdi` (alineada con `D-012`/`ROUTE-0019`).

Sin cambios de código, API, Prisma ni guards. `docs/31_MASTER_SCREEN_MAP.md` `PAGE-0020` ya usaba la ruta canónica — sin cambio. `docs/32_MASTER_NAVIGATION_ARCHITECTURE.md`, citado por `D-012` como documento a sincronizar, no existe en esta rama — no se creó (fuera del alcance de esta corrección; requiere autorización separada). El historial cronológico previo a esta fecha (EWO-002 a EWO-005, `EWO-SEC-NAV-001` T01–T03) no está registrado en este archivo — backfill pendiente, fuera del alcance de este cierre.
