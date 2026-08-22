'use client';

import { Sidebar } from './sidebar';

interface MobileNavProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps): React.JSX.Element | null {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button
        type="button"
        aria-label="Cerrar menú de navegación"
        className="bg-foreground/40 absolute inset-0"
        onClick={onClose}
      />
      <div className="relative h-full w-64 shadow-lg">
        <Sidebar onNavigate={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="text-muted-foreground hover:bg-page focus-visible:ring-action absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-sm focus-visible:outline-none focus-visible:ring-2"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
