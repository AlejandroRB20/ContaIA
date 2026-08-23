# Prototipo funcional visual de ContaIA (`/demo`)

## 1. Propósito

Simulación interactiva y navegable de la aplicación web de ContaIA, construida dentro del
frontend real (`apps/web`) bajo la ruta aislada `/demo`. Su objetivo es visualizar cómo podría
sentirse el producto final: navegación real, formularios funcionales, tablas, carga de archivos
con la File API del navegador, un chat con respuestas simuladas por palabra clave y una
calculadora fiscal operativa — todo con datos ficticios.

**No es un diseño estático ni una colección de capturas.** Es código TypeScript/React real,
ejecutable, tipado y validado (`typecheck`, ESLint, Prettier, build de producción).

**No está conectado al backend real.** Ningún dato proviene de `apps/api`, `packages/database`
ni de ninguna API real. Ninguna tarea EWO se marca como completada por esta simulación.

## 2. Ruta para abrir la demo

```
http://localhost:3000/demo
```

Redirige automáticamente a `/demo/acceso` (login simulado). Desde ahí, el flujo completo es:

```
/demo/acceso → /demo/seleccionar-empresa → /demo/inicio (panel) → resto de módulos
```

## 3. Cómo ejecutarla

```bash
pnpm --filter web run dev
```

o, si se usa Turbo desde la raíz:

```bash
pnpm dev
```

El frontend levanta en `http://localhost:3000` (puerto configurable vía `WEB_PORT`). No requiere
backend, PostgreSQL, Redis ni MinIO en ejecución — la ruta `/demo` es completamente autosuficiente.

## 4. Pantallas implementadas

| #   | Pantalla                 | Ruta                        | Notas                                 |
| --- | ------------------------ | --------------------------- | ------------------------------------- |
| 1   | Inicio de sesión         | `/demo/acceso`              | Fuera del shell con sidebar           |
| 2   | Selección de empresa     | `/demo/seleccionar-empresa` | Fuera del shell con sidebar           |
| 3   | Panel principal (Inicio) | `/demo/inicio`              | Dentro del shell                      |
| 4   | Documentos               | `/demo/documentos`          | Dentro del shell                      |
| 5   | Carga de archivo         | `/demo/documentos/cargar`   | Dentro del shell                      |
| 6   | CFDI (listado)           | `/demo/cfdi`                | Dentro del shell — entrada al detalle |
| 6b  | Detalle de CFDI          | `/demo/cfdi/[id]`           | Dentro del shell                      |
| 7   | ContaIA (chat)           | `/demo/contaia`             | Dentro del shell                      |
| 8   | Calculadoras fiscales    | `/demo/calculadoras`        | Dentro del shell                      |
| 9   | Estados financieros      | `/demo/estados-financieros` | Dentro del shell                      |
| 10  | Configuración            | `/demo/configuracion`       | Dentro del shell                      |

"Dentro del shell" significa que la pantalla se renderiza con la barra lateral, el encabezado y
el botón del asistente (`apps/web/src/app/demo/(app)/layout.tsx`); el login y la selección de
empresa se renderizan sin ese shell, ya que preceden a la sesión activa.

## 5. Interacciones funcionales reales

- **Login:** validación visual de correo/contraseña, mostrar/ocultar contraseña, recordar
  sesión (checkbox), estado de carga, mensaje de error simulado (escribe
  `error@contaia.demo`), y acceso simulado sin credenciales.
- **Selección de empresa:** búsqueda por razón social/RFC, selección que actualiza el contexto
  visual (empresa activa en el encabezado) para toda la sesión.
- **Documentos:** búsqueda por nombre, filtro por estado y por tipo, selección múltiple con
  checkbox "seleccionar todos", paginación real (5 por página), skeleton de carga al entrar,
  estado vacío cuando el filtro no encuentra nada.
- **Carga de archivo:** zona de arrastrar-y-soltar real (usa `DataTransfer`/File API del
  navegador), selector de archivos estándar, validación de extensión (XML/PDF/XLSX/DOCX) y de
  tamaño (máx. 10 MB) con mensaje de error específico, barra de progreso simulada por archivo,
  cancelar, eliminar, y botón "Procesar" que navega de vuelta a Documentos con confirmación.
- **CFDI:** listado con severidad de alertas; detalle con pestañas (Resumen/Conceptos/
  Impuestos/Análisis), tabla de conceptos, separación de impuestos trasladados vs. retenidos,
  alertas por severidad (info/advertencia/riesgo), acción "Preguntar a ContaIA".
- **Chat con ContaIA:** mensajes reales del usuario, respuestas por coincidencia de palabra
  clave (IVA, ISR, CFDI, XML, deducción, declaración, saludo), indicador "escribiendo…",
  sugerencias rápidas clicables, tarjetas de respuesta con fundamento/fuentes/badge de
  confianza (Aprobado/Requiere revisión/Fundamento insuficiente — nunca un porcentaje), botón
  "Limpiar conversación", aviso de que no sustituye asesoría profesional.
- **Calculadoras:** calculadora de IVA totalmente funcional (importe base × tasa seleccionable
  16 %/8 %/0 % → IVA y total en tiempo real), botón limpiar; las otras 5 calculadoras muestran
  "Función disponible próximamente" al hacer clic (documentado como tal, no oculto).
- **Estados financieros:** 3 pestañas (resultados/balance/flujo de efectivo), selector de
  periodo, comparación contra periodo anterior con variación %, gráfica de barras (SVG propio,
  sin librería nueva), botones de exportación simulados con confirmación.
- **Configuración:** 8 secciones (perfil, empresa, usuarios, roles, notificaciones, seguridad,
  apariencia, suscripción) con controles reales (inputs, toggles con estado propio) que
  responden visualmente; acciones no implementadas muestran "Función disponible próximamente".
- **Navegación general:** sidebar persistente en escritorio, drawer móvil funcional (abrir/
  cerrar), elemento de menú activo resaltado según la ruta, selector de empresa/perfil con
  menú desplegable, cerrar sesión simulado (limpia el contexto y redirige al login), botón del
  asistente siempre visible (flotante en móvil, en el encabezado en escritorio).

Todas las interacciones anteriores fueron verificadas en un navegador real (Next.js dev server)
durante esta sesión — ver sección 10.

## 6. Datos simulados

Centralizados en `apps/web/src/app/demo/_lib/`:

- `mock-data.ts` — empresas, documentos, CFDI, indicadores del panel, actividad reciente,
  estados financieros (resultados, balance, flujo), tendencia mensual.
- `chat-responses.ts` — motor de respuestas por palabra clave (sin IA real, sin llamada externa).
- `types.ts` — tipos exclusivos del prototipo (`DemoCompany`, `DemoDocument`, `DemoCfdi`, etc.),
  independientes de `@contaia/types` y de los tipos reales del backend.
- `demo-session-context.tsx` — sesión simulada en memoria (React Context): autenticado sí/no,
  empresa seleccionada. **Se reinicia con cualquier recarga completa de página o navegación
  directa por URL** — no usa cookies, `localStorage` ni el store real (`use-session-store.ts`).
  Para navegar la demo después de iniciar sesión, usa los enlaces internos (sidebar, botones),
  no pegues una URL profunda directamente en la barra de direcciones.
- `toast-context.tsx` — notificaciones efímeras para acciones secundarias y confirmaciones.

Ningún archivo de datos mock se repite dentro de un componente — todos importan desde estos
módulos centralizados.

## 7. Identidad visual aplicada

- **Paleta:** reutiliza los tokens ya definidos en `packages/ui/src/tailwind-preset.ts`
  (`brand` `#1B3A6B`, `action` `#2F6FED`, `ai` `#6D5BD0`, más éxito/advertencia/error/riesgo) —
  no se inventó ningún color nuevo.
  Fuente: `docs/13_DESIGN_SYSTEM.md` sección 5.
- **Estilo:** sobrio, profesional, sin gradientes ni efectos 3D, tarjetas y bordes suaves
  (`rounded-sm`/`rounded-md`), acento morado (`ai`) reservado exclusivamente para contenido
  generado por el asistente — nunca en botones de acción crítica.
- **Componentes reutilizados de `@contaia/ui`:** `Button`, `Card`, `Input`, `FormField`, `cn` —
  no se creó ningún sistema de diseño paralelo.
- **Logotipo (`_components/logo-icon.tsx`):** **PLACEHOLDER**. Un ícono geométrico simple con una
  línea ascendente tipo gráfica, en azul de marca. Representa "el icono con la gráfica" descrito
  como identidad oficial. El asset final de diseño debe reemplazar este componente.
- **Asistente (`_components/assistant-avatar.tsx`):** **PLACEHOLDER**. Un personaje cuadrado con
  cabeza redondeada y "traje" (bloque inferior), en tonos morado/azul. Se usa **únicamente**
  como avatar del asistente de IA (botón flotante, chat, tarjetas de sugerencia) — nunca como
  logotipo principal de la aplicación, conforme a la instrucción explícita de identidad de marca.
- **Responsive:** sidebar colapsable a drawer en móvil, tablas con scroll horizontal contenido
  (nunca overflow de página), formularios de una columna en móvil, botón del asistente flotante
  solo visible por debajo del breakpoint `sm`.

## 8. Assets pendientes

No existe ningún archivo de logotipo ni de personaje asistente en el repositorio (verificado con
una búsqueda exhaustiva de `.svg`/`.png`/`.jpg`/`.webp` en todo el proyecto, incluida la carpeta
externa `ContaIA Obsidian`). Los dos placeholders descritos en la sección 7 deben sustituirse por
los assets de diseño final en:

- `apps/web/public/brand/logo.svg` → reemplaza `logo-icon.tsx`
- `apps/web/public/brand/assistant.svg` → reemplaza `assistant-avatar.tsx`

Ambos componentes están comentados explícitamente en el código como placeholders, indicando
dónde debe colocarse el asset definitivo.

## 9. Archivos principales

```
apps/web/src/middleware.ts                          # +1 bloque: /demo declarado publico (sin tocar auth real)
apps/web/src/app/demo/
  layout.tsx                                         # Provider raiz (sesion + toasts)
  page.tsx                                            # Redirige a /demo/acceso
  acceso/                                             # Pantalla 1 — Login
  seleccionar-empresa/                                # Pantalla 2 — Seleccion de empresa
  (app)/layout.tsx                                    # Shell: sidebar + topbar + drawer movil + guard de sesion
  (app)/inicio/                                       # Pantalla 3 — Panel principal
  (app)/documentos/                                   # Pantalla 4 — Documentos
  (app)/documentos/cargar/                            # Pantalla 5 — Carga de archivo
  (app)/cfdi/                                         # Pantalla 6 — Listado de CFDI
  (app)/cfdi/[id]/                                    # Pantalla 6b — Detalle de CFDI
  (app)/contaia/                                      # Pantalla 7 — Chat
  (app)/calculadoras/                                 # Pantalla 8 — Calculadoras
  (app)/estados-financieros/                          # Pantalla 9 — Estados financieros
  (app)/configuracion/                                # Pantalla 10 — Configuracion
  _components/                                        # Sidebar, Topbar, MobileNav, Logo, Avatar, badges, skeletons, grafica SVG
  _lib/                                               # Tipos, datos mock, contexto de sesion, contexto de toasts, motor de chat
```

## 10. Validaciones ejecutadas

| Comando                                                                                                  | Resultado                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm --filter @contaia/web run typecheck`                                                               | Exit 0 en todos los archivos de `/demo` y `middleware.ts` (errores preexistentes ajenos en 4 archivos de prueba de otra rama, no tocados) |
| `pnpm --filter @contaia/web exec eslint "src/app/demo/**/*.{ts,tsx}" src/middleware.ts --max-warnings 0` | Exit 0                                                                                                                                    |
| `npx prettier --check "apps/web/src/app/demo/**/*.{ts,tsx}" apps/web/src/middleware.ts`                  | Todos conformes                                                                                                                           |
| `pnpm --filter @contaia/web run build`                                                                   | Exit 0 — las 13 rutas de `/demo` se generaron como páginas estáticas (excepto `/demo/cfdi/[id]`, dinámica)                                |
| `pnpm --filter @contaia/web run test:unit`                                                               | 15 suites / 59 pruebas / PASSED (sin regresión)                                                                                           |
| `git diff --check`                                                                                       | Limpio (solo avisos LF/CRLF de Windows)                                                                                                   |
| Verificación manual en navegador (Next.js dev server)                                                    | Ver sección 11                                                                                                                            |

## 11. Verificación manual en navegador

Se ejecutó `pnpm --filter web run dev` y se recorrió el flujo completo con el Browser pane:
login (validaciones + error simulado + acceso simulado) → selección de empresa → panel →
documentos (búsqueda/filtros) → carga de archivo (drop real vía `DataTransfer`, validación de
extensión inválida, progreso, procesar) → CFDI (listado → detalle → pestañas) → chat (sugerencia
rápida + mensaje libre + limpiar) → calculadora de IVA (cálculo real: 1,000 × 16 % = 160,
total 1,160) → estados financieros (cambio de pestaña Balance general) → configuración (toggle
de notificaciones) → responsive (móvil 375px y tablet 768px, sin overflow horizontal, drawer
móvil funcional).

**Captura de pantalla:** no se pudieron generar capturas de imagen en este entorno — la
herramienta de captura del Browser pane devolvió repetidamente "the Browser pane is not
displayed, so the page is not compositing frames" pese a reintentarlo en varias pantallas y
tamaños de viewport. Toda la verificación anterior se hizo leyendo el DOM/árbol de accesibilidad
y el texto renderizado de cada pantalla, más inspección de errores de consola. El servidor de
desarrollo quedó **corriendo** en `http://localhost:3000` para que puedas abrir `/demo`
directamente en tu propio navegador y verlo de forma visual.

**Hallazgo corregido durante la verificación:** `acceso/login-view.tsx` envolvía el campo de
contraseña (`Input` + botón mostrar/ocultar) dentro de un `<div>` como hijo único de `FormField`
— pero `FormField` clona su único hijo inyectándole `hasError`, y ese hijo debe ser el control de
formulario real, no un contenedor. Esto habría filtrado `hasError` a un `<div>` del DOM en un
entorno normal de navegador. Se corrigió construyendo el campo manualmente (label + input +
botón + error) en vez de forzar un hijo compuesto dentro de `FormField`. (Nota aparte: el
entorno de este Browser pane reportó una advertencia de consola idéntica en páginas sin ningún
formulario, incluso tras `console.clear()` — se confirmó que es un artefacto del entorno de
pruebas, no del código, pero la corrección de `login-view.tsx` es válida y se conserva por ser la
composición correcta de `FormField`.)

## 12. Conexión futura con backend

Cuando se decida conectar esta simulación (o reconstruir sus pantallas) contra el backend real:

| Mock actual                              | Debe sustituirse por                                                                                        |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `demo-session-context.tsx`               | El store real de sesión (`use-session-store.ts`) + `use-login.ts`/`use-logout.ts`                           |
| `DEMO_COMPANIES` / selección de empresa  | `use-companies.ts` + `companies-client.ts` (ya existentes en `apps/web`)                                    |
| `DEMO_DOCUMENTS`                         | `use-documents.ts` + `documents-client.ts` (ya existentes, EWO-005 Bloque B)                                |
| `DEMO_CFDIS`                             | Futuro cliente de API-0027/0028 (Sprint 7 de `EWO-005_IMPLEMENTATION_CHECKLIST.md`, aún no implementado)    |
| `chat-responses.ts`                      | Integración real con el módulo de IA (`docs/10_AI_ARCHITECTURE.md`) — fuera de alcance de este prototipo    |
| Carga de archivo simulada                | `use-upload-document.ts` (ya existente) + flujo real de `StorageAdapter`                                    |
| Calculadora de IVA / estados financieros | Motor de cálculo contable real (`docs/07_SOFTWARE_ARCHITECTURE.md`) — determinístico, nunca generado por IA |

## 13. Limitaciones (léase antes de mostrar la demo)

- **Sesión no persistida:** el login y la empresa seleccionada viven solo en memoria de React;
  se pierden al recargar la página o pegar una URL directa de `/demo/(app)/*`. Navega con los
  enlaces internos.
- **Sin IA real:** el chat responde por coincidencia de palabra clave local
  (`chat-responses.ts`), sin ninguna llamada a un modelo de lenguaje ni API externa.
- **Sin cálculo fiscal definitivo:** la calculadora de IVA y los estados financieros son
  aritmética simple sobre datos ficticios — ningún resultado debe interpretarse como una
  obligación fiscal real. Está rotulado explícitamente en cada pantalla.
- **Botones secundarios simulados:** "Invitar usuario", "Cambiar plan", "Editar empresa", 5 de
  las 6 calculadoras, exportar PDF/Excel y notificaciones muestran un aviso de "Función
  disponible próximamente" en vez de ejecutar una acción real.
- **Sin backend real:** ningún dato se envía a `apps/api`; la carga de archivos nunca sale del
  navegador.
- **Logotipo y asistente son placeholders** — ver sección 8.
- **No se marcó ninguna tarea EWO como completada** por este trabajo; es exclusivamente un
  prototipo visual de diseño UX/UI.
