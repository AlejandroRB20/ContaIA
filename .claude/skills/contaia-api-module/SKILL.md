---
name: contaia-api-module
description: Crear o modificar modulos de API de ContaIA con NestJS, Prisma, validacion, permisos y aislamiento multiempresa. Usar automaticamente cuando se pida implementar o cambiar endpoints, controladores, servicios, DTOs, providers, modelos, migraciones, integraciones o logica de backend.
---

# Modulo API de ContaIA

## Preparar

1. Leer `CLAUDE.md`, `MASTER_CONTEXT.md`, `docs/07_SOFTWARE_ARCHITECTURE.md`, `docs/08_API_DESIGN.md`, `docs/09_DATABASE_DESIGN.md` y la documentacion del dominio.
2. Consultar `docs/11_SECURITY_ARCHITECTURE.md` cuando el modulo maneje identidad, datos financieros, CFDI, archivos o integraciones.
3. Inspeccionar un modulo existente equivalente para adoptar sus convenciones.
4. Proponer contrato, autorizacion, alcance de migracion, pruebas y archivos antes de hacer cambios importantes.

## Implementar

- Obtener la empresa y el usuario desde el contexto autenticado; nunca confiar en un `companyId` enviado por el cliente como limite de acceso.
- Validar entradas con DTOs, normalizar errores y evitar exponer detalles internos.
- Aplicar guardas y permisos antes de leer o modificar recursos.
- Mantener transacciones y restricciones de base de datos para operaciones que deban ser atomicas.
- Registrar auditoria donde la arquitectura o el dominio lo exijan, sin registrar secretos, tokens ni datos sensibles innecesarios.
- No cambiar esquemas, migraciones, contratos publicos ni dependencias compartidas fuera del alcance autorizado.

## Verificar

1. Ejecutar pruebas unitarias e integracion relevantes, lint y typecheck.
2. Probar como minimo acceso autorizado, acceso sin permiso, empresa ajena, entrada invalida y error de dependencia.
3. Resumir contrato, seguridad aplicada, migraciones y comandos ejecutados.
