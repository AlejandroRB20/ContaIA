import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import InicioPage from './page';

import * as useSessionMock from '@/hooks/use-session';
import * as sessionStore from '@/store/use-session-store';

vi.mock('@/store/use-session-store', () => ({
  useSessionStore: vi.fn(),
}));

vi.mock('@/hooks/use-session', () => ({
  useSession: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useParams: () => ({ companyId: 'company-1' }),
}));

describe('InicioPage RBAC', () => {
  const mockSession = {
    data: {
      firstName: 'Test',
      lastName: 'User',
      memberships: [{ companyId: 'company-1', companyName: 'Empresa', role: 'ADMINISTRADOR' }],
    },
  };

  it('muestra la tarjeta de Documentos si tiene document.read', () => {
    vi.mocked(useSessionMock.useSession).mockReturnValue(
      mockSession as unknown as ReturnType<typeof useSessionMock.useSession>,
    );
    vi.mocked(sessionStore.useSessionStore).mockImplementation((selector) =>
      selector({ permissions: ['document.read'] } as unknown as sessionStore.SessionState),
    );
    render(<InicioPage />);
    expect(screen.getByText('Documentos / CFDI')).toBeDefined();
  });

  it('oculta la tarjeta de Documentos si NO tiene document.read', () => {
    vi.mocked(useSessionMock.useSession).mockReturnValue(
      mockSession as unknown as ReturnType<typeof useSessionMock.useSession>,
    );
    vi.mocked(sessionStore.useSessionStore).mockImplementation((selector) =>
      selector({ permissions: [] } as unknown as sessionStore.SessionState),
    );
    render(<InicioPage />);
    expect(screen.queryByText('Documentos / CFDI')).toBeNull();
  });
});
