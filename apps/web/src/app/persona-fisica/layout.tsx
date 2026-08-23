import type { ReactNode } from 'react';

import { AppShell } from '@/app/[companyId]/app-shell';
import { MOCK_PERSONA_FISICA_USER_NAME } from '@/lib/dashboard-mock-data';

interface PersonaFisicaLayoutProps {
  children: ReactNode;
}

/**
 * Shell del contexto Persona Física (2026-08-22, alcance solo-frontend
 * autorizado; declarada pública en `middleware.ts` el mismo día para
 * seguir el mismo patrón que `/demo`) — ruta 100% mock, sin sesión, sin
 * Membership, sin companyId real, sin ninguna llamada a `apps/api`. No usa
 * `useSession()` a propósito: llamar a `/me` desde una ruta pública
 * contradice el propio objetivo de la ruta (docs/10-multitenancy-security.md
 * regla 2 — no simular pertenencia a una Empresa que no existe).
 */
export default function PersonaFisicaLayout({
  children,
}: PersonaFisicaLayoutProps): React.JSX.Element {
  return (
    <AppShell user={MOCK_PERSONA_FISICA_USER_NAME} contextType="persona_fisica">
      {children}
    </AppShell>
  );
}
