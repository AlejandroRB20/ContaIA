'use client';

import { DashboardPreview } from '@/components/dashboard/dashboard-preview';
import { MOCK_PERSONA_FISICA_COMPANY_NAME } from '@/lib/dashboard-mock-data';

/**
 * Dashboard de demostración del contexto Persona Física (2026-08-22, alcance
 * solo-frontend autorizado) — sin Membership, sin companyId real, 100% datos
 * MOCK (`lib/dashboard-mock-data.ts`). No hace ninguna llamada a `apps/api`;
 * la persistencia real de una cuenta Persona Física y el cálculo real de ISR
 * quedan para una EWO fiscal futura.
 */
export default function PersonaFisicaInicioPage(): React.JSX.Element {
  return (
    <DashboardPreview companyName={MOCK_PERSONA_FISICA_COMPANY_NAME} contextType="persona_fisica" />
  );
}
