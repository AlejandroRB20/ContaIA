'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';

import { AssistantFab } from '../_components/assistant-fab';
import { MobileNav } from '../_components/mobile-nav';
import { Sidebar } from '../_components/sidebar';
import { Topbar } from '../_components/topbar';
import { useDemoSession } from '../_lib/demo-session-context';

/**
 * Shell del panel del prototipo: sidebar + topbar + drawer móvil. Protege
 * las pantallas internas con el estado de sesión simulado (no con la
 * autenticación real) — si no hay sesión o empresa activa, redirige al paso
 * correspondiente del flujo de demostración.
 */
export default function DemoAppLayout({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element | null {
  const router = useRouter();
  const { isAuthenticated, selectedCompany } = useDemoSession();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/demo/acceso');
      return;
    }
    if (!selectedCompany) {
      router.replace('/demo/seleccionar-empresa');
    }
  }, [isAuthenticated, selectedCompany, router]);

  if (!isAuthenticated || !selectedCompany) {
    return null;
  }

  return (
    <div className="flex min-h-dvh">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMobileNav={() => setIsMobileNavOpen(true)} />
        <main className="p-md md:p-lg flex-1">{children}</main>
      </div>
      <AssistantFab />
    </div>
  );
}
