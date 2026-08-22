---
name: contaia-fiscal-safety
description: Evaluar o implementar funcionalidades que interpretan datos contables o fiscales mexicanos en ContaIA. Usar automaticamente cuando la tarea mencione CFDI, SAT, RFC, IVA, ISR, regimenes, declaraciones, deducciones, calculos, catalogos fiscales o textos fiscales para usuarios.
---

# Seguridad fiscal de ContaIA

Leer `references/fiscal-source-policy.md` antes de proponer reglas fiscales, validaciones de negocio o textos de cumplimiento.

## Flujo

1. Separar el requerimiento en estructura tecnica, datos de entrada, regla fiscal y mensaje para usuario.
2. Identificar cada regla que dependa de vigencia, regimen, ejercicio, catalogo SAT o interpretacion legal.
3. Para cada regla variable, pedir una fuente oficial validada por el usuario o usar una fuente oficial vigente con URL y fecha de consulta. No presentar la regla como asesoria profesional.
4. Permitir reglas configurables y versionadas cuando el producto deba conservar historico; no incrustar tasas, catalogos o plazos volatiles en componentes web.
5. Implementar validaciones tecnicas y trazabilidad solo dentro del alcance aprobado.

## Limites

- No inventar obligaciones, tasas, deducciones, plazos ni criterios del SAT.
- No afirmar que una declaracion, CFDI o calculo es correcto sin la evidencia requerida y las validaciones del dominio.
- No usar datos de una empresa para obtener conclusiones de otra.
- Marcar incertidumbres, supuestos y datos faltantes de manera visible.

## Entrega

Indicar reglas afectadas, fuente y fecha, datos necesarios, supuestos, pruebas realizadas y cualquier revision de contador responsable pendiente.
