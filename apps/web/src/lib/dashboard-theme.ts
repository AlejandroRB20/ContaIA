/**
 * Tokens visuales del panel financiero — alineados a los colores reales de
 * `docs/13_DESIGN_SYSTEM.md` (seccion 5, marca `#1B3A6B` / accion `#2F6FED` /
 * semaforo fiscal exito-advertencia-error). Modo oscuro permanente
 * (2026-08-22, alcance solo-frontend autorizado) — no es un toggle, es el
 * unico modo: fondo casi negro (`#0E1218`, texto principal `#E6E9EF`,
 * texto secundario `#9AA3B2`, bordes `#2A313C`, superficie de tarjeta
 * `#161B22`), tomados de la variante oscura de docs/13 seccion 5. El
 * semaforo fiscal (exito/advertencia/error) se aclara un poco frente a su
 * valor de docs/13 (pensado para fondo claro) para mantener contraste AA
 * sobre un fondo casi negro — docs/13 no define una variante oscura propia
 * para esos tres colores, así que el ajuste es una decision de este
 * refinamiento, no un valor documentado. Sigue plano: sin gradientes
 * decorativos, sin blur, sin glow — solo superficies solidas y bordes
 * sutiles. Locales a `components/dashboard/**` — no sustituyen los tokens
 * compartidos de `@contaia/ui` (`tailwind-preset.ts`).
 */
export const DASHBOARD_COLORS = {
  page: '#0E1218',
  sidebar: '#0E1218',
  sidebarActiveItem: '#1B3A6B',
  sidebarBorder: '#2A313C',
  sidebarTextMuted: '#9AA3B2',
  accent: '#2F6FED',
  accentTint: 'rgba(47, 111, 237, 0.16)',
  cardBg: '#161B22',
  cardBorder: '#2A313C',
  cardShadow: '0 1px 2px rgba(0, 0, 0, 0.24), 0 1px 3px rgba(0, 0, 0, 0.32)',
  /** Para la gráfica principal — el "protagonista" del panel, un poco más de elevación que una tarjeta normal. */
  cardShadowElevated: '0 2px 4px rgba(0, 0, 0, 0.28), 0 4px 12px rgba(0, 0, 0, 0.36)',
  searchBg: '#1B2129',
  headingText: '#E6E9EF',
  mutedText: '#9AA3B2',
  fadedText: '#7A8699',
  success: '#2FAE72',
  successTint: 'rgba(47, 174, 114, 0.16)',
  warning: '#D99A3D',
  warningTint: 'rgba(217, 154, 61, 0.18)',
  danger: '#E05A4B',
  dangerTint: 'rgba(224, 90, 75, 0.16)',
  egresosLine: '#8B9DC3',
  overlay: 'rgba(0, 0, 0, 0.55)',
} as const;

/**
 * Micro-interaccion hover compartida para botones REALES de este panel
 * (con `onClick`/`href` funcional) — nunca aplicar a un stub "Próximamente"
 * deshabilitado, eso simularia una funcionalidad que no existe. Una sola
 * clase para que cualquier boton nuevo la herede sin repetir el hover a
 * mano. Usa la utilidad `transition` de Tailwind (no `transition-all`):
 * cubre color/background-color/border-color/transform/box-shadow con una
 * sola declaracion, sin arrastrar propiedades de layout costosas.
 */
export const DASHBOARD_HOVER_INTERACTIVE = 'transition duration-200 ease-out hover:scale-105';

/**
 * Paleta categórica para `category-breakdown-card.tsx` (dona de gastos/
 * ingresos) — cinco tonos deliberadamente distintos de los colores
 * semánticos (éxito/advertencia/error/marca) para no insinuar que un
 * segmento del gráfico es un estado fiscal. Plana, sin degradado.
 */
export const DASHBOARD_CATEGORY_COLORS: readonly string[] = [
  '#2F6FED',
  '#3DBFA8',
  '#E0A23D',
  '#9B8AE6',
  '#6B7685',
];
