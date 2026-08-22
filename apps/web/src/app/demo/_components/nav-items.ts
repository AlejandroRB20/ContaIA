export interface DemoNavItem {
  readonly href: string;
  readonly label: string;
  readonly icon:
    'inicio' | 'documentos' | 'cfdi' | 'calculadoras' | 'estados' | 'contaia' | 'config';
}

/** Menú principal del prototipo (alcance de esta demo, no la IA completa de docs/14). */
export const DEMO_NAV_ITEMS: readonly DemoNavItem[] = [
  { href: '/demo/inicio', label: 'Inicio', icon: 'inicio' },
  { href: '/demo/documentos', label: 'Documentos', icon: 'documentos' },
  { href: '/demo/cfdi', label: 'CFDI', icon: 'cfdi' },
  { href: '/demo/calculadoras', label: 'Calculadoras', icon: 'calculadoras' },
  { href: '/demo/estados-financieros', label: 'Estados financieros', icon: 'estados' },
  { href: '/demo/contaia', label: 'ContaIA', icon: 'contaia' },
  { href: '/demo/configuracion', label: 'Configuración', icon: 'config' },
];
