---
name: contaia-web-feature
description: Construir o modificar funcionalidades web de ContaIA, incluidas pantallas, formularios, dashboards y flujos de usuario. Usar automaticamente cuando se pida crear, cambiar, reparar o revisar frontend, rutas, componentes React, formularios, UX, accesibilidad, responsive design, estados de carga o integracion web con la API.
---

# Funcionalidad web de ContaIA

## Preparar

1. Leer `CLAUDE.md`, `MASTER_CONTEXT.md`, `docs/01_PRD.md` y la documentacion del flujo solicitado.
2. Consultar `docs/12_FRONTEND_ARCHITECTURE.md`, `docs/13_DESIGN_SYSTEM.md` y `docs/15_UX_FLOWS.md` antes de decidir estructura o componentes.
3. Inspeccionar componentes, rutas, pruebas y convenciones existentes antes de crear archivos.
4. Presentar alcance, archivos previstos, permisos requeridos y criterios de aceptacion. Esperar autorizacion si el cambio es importante.

## Implementar

- Reutilizar componentes y patrones existentes; no introducir una libreria de UI sin justificarla y aprobarla.
- Diseñar para escritorio y movil, con etiquetas, foco visible, navegacion por teclado y mensajes entendibles en español de Mexico.
- Cubrir estados de carga, vacio, error, exito y reintento cuando aplique.
- No revelar datos de otra empresa ni asumir permisos del usuario actual. Mostrar u ocultar acciones segun el permiso recibido del backend.
- Mantener importes, fechas, RFC y datos fiscales como datos de dominio: no calcular reglas fiscales nuevas en la interfaz.
- No simular resultados financieros o fiscales como si fueran definitivos; identificar claramente datos pendientes, estimados o con error.

## Verificar

1. Ejecutar las pruebas, typecheck y lint aplicables al paquete tocado.
2. Verificar manualmente los estados y el flujo principal.
3. Informar archivos cambiados, pruebas ejecutadas y cualquier decision pendiente.
