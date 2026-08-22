'use client';

import { Button, Card } from '@contaia/ui';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

import { LogoIcon } from '../_components/logo-icon';
import { useDemoSession } from '../_lib/demo-session-context';
import { DEMO_COMPANIES } from '../_lib/mock-data';
import { useToast } from '../_lib/toast-context';
import type { DemoCompany } from '../_lib/types';

export function CompanySelectorView(): React.JSX.Element {
  const router = useRouter();
  const { selectCompany } = useDemoSession();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');

  const filteredCompanies = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return DEMO_COMPANIES;
    }
    return DEMO_COMPANIES.filter(
      (company) =>
        company.razonSocial.toLowerCase().includes(normalized) ||
        company.rfc.toLowerCase().includes(normalized),
    );
  }, [query]);

  function handleSelect(company: DemoCompany): void {
    selectCompany(company);
    router.push('/demo/inicio');
  }

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <LogoIcon />
      </div>

      <h1 className="text-foreground text-xl font-semibold">¿Con qué empresa quieres trabajar?</h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Elige una empresa para continuar. Puedes cambiarla en cualquier momento desde el menú de tu
        perfil.
      </p>

      <label htmlFor="buscar-empresa" className="sr-only">
        Buscar empresa
      </label>
      <input
        id="buscar-empresa"
        type="search"
        placeholder="Buscar por razón social o RFC…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="border-border text-foreground placeholder:text-muted-foreground focus:ring-action mt-5 h-10 w-full rounded-sm border bg-white px-3 text-sm focus:outline-none focus:ring-2"
      />

      <div className="gap-md mt-5 flex flex-col">
        {filteredCompanies.map((company) => (
          <Card
            key={company.id}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-sm font-semibold text-white"
                style={{ backgroundColor: company.colorAcento }}
                aria-hidden="true"
              >
                {company.iniciales}
              </span>
              <div>
                <p className="text-foreground text-sm font-semibold">{company.razonSocial}</p>
                <p className="text-muted-foreground text-xs">
                  RFC {company.rfc} · {company.regimen}
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Rol: <span className="text-foreground font-medium">{company.rolUsuario}</span>
                  {' · '}
                  Último acceso: {company.ultimoAcceso}
                </p>
              </div>
            </div>
            <Button variant="primary" onClick={() => handleSelect(company)} className="sm:w-auto">
              Seleccionar
            </Button>
          </Card>
        ))}

        {filteredCompanies.length === 0 ? (
          <p className="text-muted-foreground text-center text-sm">
            No encontramos empresas que coincidan con &quot;{query}&quot;.
          </p>
        ) : null}
      </div>

      <Button
        variant="secondary"
        className="mt-6 w-full sm:w-auto"
        onClick={() => showToast('Función disponible próximamente.', 'info')}
      >
        + Crear empresa
      </Button>
    </main>
  );
}
