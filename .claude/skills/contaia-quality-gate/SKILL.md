---
name: contaia-quality-gate
description: Revisar cambios de ContaIA antes de entregar, con foco en alcance, pruebas, seguridad, aislamiento multiempresa, UX y documentacion. Usar automaticamente cuando se pida revisar un diff, hacer code review, validar una entrega, comprobar pruebas, encontrar riesgos o decidir si una funcionalidad esta lista.
---

# Control de calidad de ContaIA

## Revisar

1. Leer `CLAUDE.md`, el requerimiento y la documentacion de dominio relevante.
2. Inspeccionar `git diff`, archivos afectados y pruebas existentes. No modificar archivos salvo que se solicite expresamente.
3. Clasificar hallazgos por bloqueante, importante o mejora.

## Lista de control

- El cambio resuelve el requerimiento sin ampliar el alcance.
- La empresa y los permisos se validan en backend cuando hay datos protegidos.
- Las entradas se validan, los errores son seguros y no se exponen secretos.
- La interfaz contempla carga, vacio, error, exito, movil y teclado cuando aplica.
- Las reglas fiscales tienen fuente, vigencia y limites claros; activar `contaia-fiscal-safety` si intervienen.
- Las pruebas cubren el camino principal y fallos relevantes.
- No hay cambios accidentales, dependencias innecesarias, credenciales ni archivos generados indebidos.

## Entregar

Reportar primero los bloqueantes con archivo y razon. Despues listar pruebas ejecutadas, riesgos residuales y una recomendacion clara: listo, listo con observaciones o no listo.
