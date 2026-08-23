'use client';

import Link from 'next/link';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { LogoIcon } from '@/components/brand/logo-icon';
import { DASHBOARD_COLORS, DASHBOARD_HOVER_INTERACTIVE } from '@/lib/dashboard-theme';

export interface DashboardNavItem {
  readonly id: string;
  readonly label: string;
  /** Sin `href` → ítem visual/deshabilitado (módulo aún no disponible como ruta real). */
  readonly href?: string;
  readonly active?: boolean;
}

export interface DashboardNavGroup {
  readonly title?: string;
  readonly items: readonly DashboardNavItem[];
}

interface DashboardSidebarProps {
  readonly navGroups: readonly DashboardNavGroup[];
  readonly footer?: ReactNode;
}

interface IndicatorRect {
  readonly top: number;
  readonly height: number;
}

/**
 * Sidebar visual fiel a `ContaIA Dashboard V2 (standalone) 2.html`
 * (EWO-frontend-ui-02): fondo navy, ítem activo resaltado, secciones
 * agrupadas por etiqueta. Componente presentacional — no decide navegación
 * real ni permisos; eso lo resuelve quien lo use (`/demo` con datos ficticios,
 * `/[companyId]` con Membership real).
 *
 * La pastilla de fondo (2026-08-22) es un único elemento que se desliza con
 * `transform: translateY()` hacia el ítem con hover, o hacia el ítem activo
 * cuando no hay hover — sin Framer Motion (no está instalado en el
 * proyecto), con posición calculada vía `offsetTop`/`offsetHeight` de cada
 * ítem real. Relleno sólido + línea de acento sin difuminado, deliberado:
 * sin glow ni blur, para no romper la regla "plano y legible" del resto del
 * panel. No aplica a los ítems "Próximamente" (sin `href`, sin ref, sin
 * listener de hover).
 */
export function DashboardSidebar({ navGroups, footer }: DashboardSidebarProps): React.JSX.Element {
  const itemRefs = useRef(new Map<string, HTMLElement>());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IndicatorRect | null>(null);

  const activeId = navGroups.flatMap((group) => group.items).find((item) => item.active)?.id;
  const targetId = hoveredId ?? activeId ?? null;

  useEffect(() => {
    const el = targetId ? itemRefs.current.get(targetId) : undefined;
    setIndicator(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
  }, [targetId, navGroups]);

  return (
    <aside
      className="hidden h-full w-[252px] shrink-0 flex-col border-r lg:flex"
      style={{
        backgroundColor: DASHBOARD_COLORS.sidebar,
        borderColor: DASHBOARD_COLORS.sidebarBorder,
      }}
    >
      <div className="flex h-16 items-center px-4">
        <LogoIcon onDark />
      </div>

      <nav
        aria-label="Navegación principal"
        className="relative flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-2"
        onMouseLeave={() => setHoveredId(null)}
      >
        {indicator ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 -z-10 rounded-lg transition-transform duration-200 ease-in-out"
            style={{
              height: indicator.height,
              transform: `translateY(${indicator.top}px)`,
              backgroundColor: DASHBOARD_COLORS.sidebarActiveItem,
              boxShadow: `inset 3px 0 0 ${DASHBOARD_COLORS.accent}`,
            }}
          />
        ) : null}
        {navGroups.map((group, groupIndex) => (
          <div key={group.title ?? `group-${groupIndex}`} className="flex flex-col gap-1">
            {group.title ? (
              <span
                className="px-2 pb-1 text-[10.5px] font-bold uppercase"
                style={{ color: DASHBOARD_COLORS.sidebarTextMuted, letterSpacing: '0.84px' }}
              >
                {group.title}
              </span>
            ) : null}
            {group.items.map((item) => {
              const isHighlighted = item.active || hoveredId === item.id;
              const baseClassName =
                'origin-left relative z-10 rounded-lg px-3 py-2 text-[13px] font-medium';

              if (item.href) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    ref={(el) => {
                      if (el) itemRefs.current.set(item.id, el);
                      else itemRefs.current.delete(item.id);
                    }}
                    onMouseEnter={() => setHoveredId(item.id)}
                    aria-current={item.active ? 'page' : undefined}
                    className={`${baseClassName} ${DASHBOARD_HOVER_INTERACTIVE} ${
                      isHighlighted ? 'font-semibold text-white' : 'text-[#9AA3B2]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <span
                  key={item.id}
                  title="Próximamente"
                  aria-disabled="true"
                  className={`${baseClassName} cursor-not-allowed text-[#9AA3B2] opacity-70`}
                >
                  {item.label}
                </span>
              );
            })}
          </div>
        ))}
      </nav>

      {footer ? (
        <div className="border-t px-4 py-4" style={{ borderColor: DASHBOARD_COLORS.sidebarBorder }}>
          {footer}
        </div>
      ) : null}
    </aside>
  );
}
