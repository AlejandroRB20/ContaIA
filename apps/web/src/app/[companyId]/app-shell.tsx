'use client';

import type { MembershipSummary, UserProfile } from '@contaia/types';
import { useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import type { DashboardNavGroup } from '@/components/dashboard/dashboard-sidebar';
import { useLogout } from '@/hooks/use-logout';
import { DASHBOARD_COLORS } from '@/lib/dashboard-theme';
import { useSessionStore } from '@/store/use-session-store';

const ROLE_LABELS: Record<string, string> = {
  ADMINISTRADOR: 'Administrador',
  CONTADOR: 'Contador',
  AUXILIAR: 'Auxiliar',
  SUPERVISOR: 'Supervisor',
  AUDITOR: 'Auditor',
  ESTUDIANTE: 'Estudiante',
};

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((word) => word[0]?.toUpperCase() ?? '');
  return letters.join('') || '—';
}

export type AppShellContextType = 'persona_moral' | 'persona_fisica';

interface AppShellProps {
  /** Solo se leen `firstName`/`lastName` — permite pasar un usuario mock en contexto Persona Física. */
  user: Pick<UserProfile, 'firstName' | 'lastName'>;
  /** Contexto de trabajo activo — 'persona_fisica' no requiere `membership`/`companyId` (ruta demo/mock, sin sesión). */
  contextType?: AppShellContextType;
  membership?: MembershipSummary;
  companyId?: string;
  children: ReactNode;
}

/**
 * Shell principal de la aplicación: barra lateral + encabezado + contenido,
 * fiel al diseño de `ContaIA Dashboard V2 (standalone) 2.html`
 * (EWO-frontend-ui-02). La navegación se filtra por permisos del Rol actual
 * (cosmético — la autorización real siempre ocurre en el servidor,
 * docs/19_FRONTEND_IMPLEMENTATION_PLAN.md sección 11). Los módulos que
 * todavía no tienen ruta real (Contabilidad, Reportes, Asistente IA) se
 * muestran sin `href` — visibles pero no navegables, para no presentar
 * funcionalidad falsa como real. Documentos sí tiene ruta real y se
 * muestra solo si el usuario tiene `document.read`.
 *
 * Contexto Persona Física (2026-08-22, alcance solo-frontend autorizado):
 * `contextType="persona_fisica"` cambia la navegación a un subconjunto fijo
 * (Inicio, Documentos, Mi Declaración/Régimen Fiscal, Configuración) y no
 * depende de `membership` ni de permisos reales — es una ruta 100% mock
 * (`/persona-fisica/inicio`), sin Membership ni companyId real.
 */
export function AppShell({
  user,
  contextType = 'persona_moral',
  membership,
  companyId,
  children,
}: AppShellProps): React.JSX.Element {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const permissions = useSessionStore((state) => state.permissions);
  const logout = useLogout();
  const isPersonaFisica = contextType === 'persona_fisica';

  const inicioHref = isPersonaFisica ? '/persona-fisica/inicio' : `/${companyId}/inicio`;
  const documentosHref = `/${companyId}/documentos`;
  const canReadCompanies = permissions.includes('company.read');
  const canReadDocuments = permissions.includes('document.read');

  const navGroups: DashboardNavGroup[] = isPersonaFisica
    ? [
        {
          title: 'Principal',
          items: [
            { id: 'inicio', label: 'Inicio', href: inicioHref, active: pathname === inicioHref },
            { id: 'documentos', label: 'Documentos' },
            { id: 'declaracion', label: 'Mi Declaración / Régimen Fiscal' },
          ],
        },
        {
          items: [
            {
              id: 'configuracion',
              label: 'Configuración',
              href: '/configuracion/personal',
              active: pathname.startsWith('/configuracion'),
            },
          ],
        },
      ]
    : [
        {
          title: 'Principal',
          items: [
            { id: 'inicio', label: 'Inicio', href: inicioHref, active: pathname === inicioHref },
            { id: 'contabilidad', label: 'Contabilidad' },
            canReadDocuments
              ? {
                  id: 'documentos',
                  label: 'Documentos',
                  href: documentosHref,
                  active: pathname.startsWith(documentosHref),
                }
              : { id: 'documentos', label: 'Documentos' },
            ...(canReadCompanies
              ? [
                  {
                    id: 'empresas',
                    label: 'Empresas',
                    href: '/empresas',
                    active: pathname.startsWith('/empresas'),
                  },
                ]
              : []),
          ],
        },
        {
          title: 'Inteligencia artificial',
          items: [{ id: 'asistente', label: 'Asistente IA' }],
        },
        {
          items: [
            {
              id: 'configuracion',
              label: 'Configuración',
              href: '/configuracion/personal',
              active: pathname.startsWith('/configuracion'),
            },
          ],
        },
      ];

  function handleSwitchCompany() {
    router.push(`/seleccionar-empresa?next=${inicioHref}`);
  }

  function handleLogout() {
    logout.mutate(undefined, {
      onSettled: () => {
        void queryClient.clear();
        router.replace('/acceso/iniciar-sesion');
      },
    });
  }

  const displayName = isPersonaFisica
    ? 'Mi contabilidad personal'
    : (membership?.companyName ?? '');
  const displayInitials = isPersonaFisica ? 'PF' : initialsOf(membership?.companyName ?? '');
  const displayRole = isPersonaFisica
    ? 'Persona física'
    : (ROLE_LABELS[membership?.role ?? ''] ?? membership?.role ?? '');

  return (
    <DashboardShell
      navGroups={navGroups}
      companyName={displayName}
      companyInitials={displayInitials}
      userName={`${user.firstName} ${user.lastName}`}
      userRole={displayRole}
      userInitials={initialsOf(`${user.firstName} ${user.lastName}`)}
      onLogout={handleLogout}
      isLoggingOut={logout.isPending}
      onSwitchCompany={handleSwitchCompany}
      switchLabel={isPersonaFisica ? 'Cambiar' : 'Cambiar empresa'}
      sidebarFooter={
        <div className="flex flex-col gap-0.5">
          <span className="text-[12.5px] font-semibold text-white">
            {user.firstName} {user.lastName}
          </span>
          <span className="text-[11px]" style={{ color: DASHBOARD_COLORS.sidebarTextMuted }}>
            {displayName}
          </span>
        </div>
      }
    >
      {children}
    </DashboardShell>
  );
}
