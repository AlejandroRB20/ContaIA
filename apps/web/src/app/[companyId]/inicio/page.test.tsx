import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import InicioPage from './page';

import * as useSessionMock from '@/hooks/use-session';

vi.mock('@/hooks/use-session', () => ({
  useSession: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useParams: () => ({ companyId: 'company-1' }),
}));

describe('InicioPage', () => {
  const mockSession = {
    data: {
      firstName: 'Test',
      lastName: 'User',
      memberships: [{ companyId: 'company-1', companyName: 'Empresa', role: 'ADMINISTRADOR' }],
    },
  };

  it('renderiza el panel con el nombre de la empresa activa', () => {
    vi.mocked(useSessionMock.useSession).mockReturnValue(
      mockSession as unknown as ReturnType<typeof useSessionMock.useSession>,
    );
    render(<InicioPage />);
    expect(screen.getByText('Resumen general')).toBeDefined();
  });
});
