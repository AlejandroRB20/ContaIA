'use client';

import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { useEffect } from 'react';

import { AppShell } from '@/app/[companyId]/app-shell';
import { useSession } from '@/hooks/use-session';

interface PersonaFisicaLayoutProps {
  children: ReactNode;
}

/**
 * Shell del contexto Persona Física (2026-08-22, alcance solo-frontend
 * autorizado) — requiere sesión autenticada pero NO Membership de Empresa:
 * es una ruta 100% mock, separada del árbol `[companyId]` para no simular
 * pertenencia a una Empresa que no existe (docs/10-multitenancy-security.md
 * regla 2). No llama a `useMyPermissions` ni a ningún endpoint de negocio.
 */
export default function PersonaFisicaLayout({
  children,
}: PersonaFisicaLayoutProps): React.JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const session = useSession();

  useEffect(() => {
    if (session.isLoading) return;

    if (session.isError || !session.data) {
      router.replace(`/acceso/iniciar-sesion?next=${encodeURIComponent(pathname)}`);
    }
  }, [session.isLoading, session.isError, session.data, router, pathname]);

  if (session.isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-muted-foreground text-sm">Cargando…</p>
      </div>
    );
  }

  if (session.isError || !session.data) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-danger text-sm">No se pudo cargar la sesión.</p>
      </div>
    );
  }

  return (
    <AppShell user={session.data} contextType="persona_fisica">
      {children}
    </AppShell>
  );
}
