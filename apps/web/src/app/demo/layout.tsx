import type { ReactNode } from 'react';

import { DemoSessionProvider } from './_lib/demo-session-context';
import { ToastProvider } from './_lib/toast-context';

export const metadata = {
  title: 'ContaIA — Prototipo funcional (demo)',
  description:
    'Simulación interactiva y navegable de ContaIA con datos ficticios. No está conectada al backend real — ver docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md.',
};

/**
 * Raíz del prototipo funcional visual (EWO-005, tarea de diseño UX/UI).
 * Envuelve toda la simulación (`/demo/acceso`, `/demo/seleccionar-empresa`
 * y las pantallas del panel bajo `(app)`) en un único estado de sesión
 * simulado en memoria — ver `_lib/demo-session-context.tsx`. Aislado por
 * completo del estado real de la aplicación (`use-session-store.ts`).
 */
export default function DemoLayout({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <DemoSessionProvider>
      <ToastProvider>
        <div className="bg-page text-foreground min-h-dvh font-sans">{children}</div>
      </ToastProvider>
    </DemoSessionProvider>
  );
}
