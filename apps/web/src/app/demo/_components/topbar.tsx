'use client';

import { Button } from '@contaia/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { useDemoSession } from '../_lib/demo-session-context';
import { DEMO_USER } from '../_lib/mock-data';
import { useToast } from '../_lib/toast-context';

import { AssistantAvatar } from './assistant-avatar';

interface TopbarProps {
  readonly onOpenMobileNav: () => void;
}

export function Topbar({ onOpenMobileNav }: TopbarProps): React.JSX.Element {
  const router = useRouter();
  const { selectedCompany, logout } = useDemoSession();
  const { showToast } = useToast();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  function handleLogout(): void {
    logout();
    router.push('/demo/acceso');
  }

  return (
    <header className="border-border px-md gap-sm sticky top-0 z-30 flex h-16 items-center border-b bg-white">
      <button
        type="button"
        onClick={onOpenMobileNav}
        aria-label="Abrir menú de navegación"
        className="text-foreground hover:bg-page focus-visible:ring-action flex h-9 w-9 items-center justify-center rounded-sm focus-visible:outline-none focus-visible:ring-2 lg:hidden"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 6h16M4 12h16M4 18h16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="border-border bg-page hidden min-w-0 items-center gap-2 rounded-sm border px-3 py-1.5 md:flex">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-[11px] font-semibold text-white"
          style={{ backgroundColor: selectedCompany?.colorAcento ?? '#1B3A6B' }}
          aria-hidden="true"
        >
          {selectedCompany?.iniciales ?? '—'}
        </span>
        <span className="text-foreground truncate text-sm font-medium">
          {selectedCompany?.razonSocial ?? 'Sin empresa seleccionada'}
        </span>
      </div>

      <div className="relative ml-2 hidden max-w-sm flex-1 md:block">
        <label htmlFor="demo-search" className="sr-only">
          Buscar en ContaIA
        </label>
        <input
          id="demo-search"
          type="search"
          placeholder="Buscar documentos, CFDI…"
          className="border-border bg-page text-foreground placeholder:text-muted-foreground focus:ring-action h-9 w-full rounded-sm border px-3 text-sm focus:outline-none focus:ring-2"
          onChange={() => showToast('La búsqueda global es solo visual en esta demo.', 'info')}
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          aria-label="Notificaciones"
          onClick={() => showToast('Función disponible próximamente.', 'info')}
          className="text-foreground hover:bg-page focus-visible:ring-action relative flex h-9 w-9 items-center justify-center rounded-sm focus-visible:outline-none focus-visible:ring-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z M10 19a2 2 0 0 0 4 0"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="bg-danger absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold text-white">
            3
          </span>
        </button>

        <Link
          href="/demo/contaia"
          className="gap-xs bg-ai/10 text-ai hover:bg-ai/20 hidden items-center rounded-sm px-3 py-1.5 text-sm font-medium sm:inline-flex"
        >
          <AssistantAvatar size={20} />
          Preguntar a ContaIA
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsProfileOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={isProfileOpen}
            className="bg-brand focus-visible:ring-action flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            AR
          </button>
          {isProfileOpen ? (
            <div
              role="menu"
              className="border-border absolute right-0 top-11 w-56 rounded-md border bg-white p-2 shadow-md"
            >
              <p className="px-sm text-foreground py-1 text-sm font-medium">{DEMO_USER.nombre}</p>
              <p className="px-sm text-muted-foreground truncate pb-2 text-xs">
                {DEMO_USER.correo}
              </p>
              <Link
                href="/demo/configuracion"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="px-sm text-foreground hover:bg-page block rounded-sm py-2 text-sm"
              >
                Configuración
              </Link>
              <Link
                href="/demo/seleccionar-empresa"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="px-sm text-foreground hover:bg-page block rounded-sm py-2 text-sm"
              >
                Cambiar empresa
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="px-sm text-danger hover:bg-danger/5 mt-1 block w-full rounded-sm py-2 text-left text-sm"
              >
                Cerrar sesión
              </button>
            </div>
          ) : null}
        </div>

        <Button variant="ghost" className="hidden lg:inline-flex" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </div>
    </header>
  );
}
