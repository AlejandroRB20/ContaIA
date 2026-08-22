'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { AssistantAvatar } from './assistant-avatar';

/** Botón flotante persistente de acceso al asistente (docs/14 sección 4: "Accesible, nunca oculto"). */
export function AssistantFab(): React.JSX.Element | null {
  const pathname = usePathname();
  if (pathname === '/demo/contaia') {
    return null;
  }

  return (
    <Link
      href="/demo/contaia"
      aria-label="Abrir el asistente ContaIA"
      className="bg-ai focus-visible:ring-ai fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:hidden"
    >
      <AssistantAvatar size={36} />
    </Link>
  );
}
