'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LogoIcon } from './logo-icon';
import { NavIcon } from './nav-icon';
import { DEMO_NAV_ITEMS } from './nav-items';

interface SidebarProps {
  readonly onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps): React.JSX.Element {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="border-border flex h-full w-64 flex-col border-r bg-white"
    >
      <div className="px-md border-border flex h-16 items-center border-b">
        <LogoIcon />
      </div>
      <ul className="gap-xs px-sm flex flex-1 flex-col py-4">
        {DEMO_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? 'page' : undefined}
                className={`gap-sm px-sm focus-visible:ring-action flex items-center rounded-sm py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isActive ? 'bg-action/10 text-action' : 'text-foreground hover:bg-page'
                }`}
              >
                <NavIcon icon={item.icon} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-border px-md text-muted-foreground py-4 text-xs">
        Prototipo funcional — datos de demostración
      </div>
    </nav>
  );
}
