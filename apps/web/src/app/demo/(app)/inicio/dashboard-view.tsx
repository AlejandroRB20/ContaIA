'use client';

import { Card } from '@contaia/ui';
import Link from 'next/link';
import { useState } from 'react';

import { AssistantAvatar } from '../../_components/assistant-avatar';
import { SimpleBarChart } from '../../_components/simple-bar-chart';
import { StatCard } from '../../_components/stat-card';
import { useDemoSession } from '../../_lib/demo-session-context';
import {
  DEMO_ACTIVITY,
  DEMO_MONTHLY_TREND,
  DEMO_QUICK_INDICATORS,
  DEMO_RECOMMENDATIONS,
  DEMO_USER,
} from '../../_lib/mock-data';

const PERIODS = ['Julio 2026', 'Junio 2026', 'Mayo 2026'];

const QUICK_LINKS = [
  { href: '/demo/documentos/cargar', label: 'Cargar documento' },
  { href: '/demo/cfdi', label: 'Ver CFDI' },
  { href: '/demo/calculadoras', label: 'Calculadoras' },
  { href: '/demo/estados-financieros', label: 'Estados financieros' },
];

export function DashboardView(): React.JSX.Element {
  const { selectedCompany } = useDemoSession();
  const [period, setPeriod] = useState(PERIODS[0]);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="gap-sm mb-1 flex flex-wrap items-center justify-between">
        <div>
          <h1 className="text-foreground text-xl font-semibold">
            Hola, {DEMO_USER.nombre.split(' ')[0]}
          </h1>
          <p className="text-muted-foreground text-sm">
            {selectedCompany?.razonSocial} · datos de demostración, no representan cálculos fiscales
            reales.
          </p>
        </div>
        <label className="text-sm">
          <span className="sr-only">Periodo</span>
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="border-border text-foreground focus:ring-action h-9 rounded-sm border bg-white px-3 text-sm focus:outline-none focus:ring-2"
          >
            {PERIODS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mb-lg mt-md grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DEMO_QUICK_INDICATORS.map((indicator) => (
          <StatCard key={indicator.etiqueta} indicator={indicator} />
        ))}
      </div>

      <div className="gap-lg grid grid-cols-1 lg:grid-cols-3">
        <div className="gap-lg flex flex-col lg:col-span-2">
          <Card>
            <h2 className="text-foreground text-sm font-semibold">Ingresos — últimos 6 meses</h2>
            <p className="mb-sm text-muted-foreground text-xs">
              Cifras en miles de MXN (demostración)
            </p>
            <SimpleBarChart
              data={[...DEMO_MONTHLY_TREND]}
              ariaLabel="Ingresos mensuales de demostración"
            />
          </Card>

          <Card>
            <h2 className="mb-sm text-foreground text-sm font-semibold">Accesos rápidos</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-border text-foreground hover:border-action hover:text-action focus-visible:ring-action rounded-sm border px-3 py-3 text-center text-sm font-medium focus-visible:outline-none focus-visible:ring-2"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="mb-sm text-foreground text-sm font-semibold">Actividad reciente</h2>
            <ul className="gap-sm flex flex-col">
              {DEMO_ACTIVITY.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="text-foreground">{item.texto}</span>
                  <span className="text-muted-foreground shrink-0 text-xs">{item.hora}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="gap-lg flex flex-col">
          <Card className="border-ai/30 bg-ai/5">
            <div className="mb-sm flex items-center gap-2">
              <AssistantAvatar size={28} />
              <h2 className="text-foreground text-sm font-semibold">Recomendaciones de ContaIA</h2>
            </div>
            <ul className="gap-sm text-foreground flex flex-col text-sm">
              {DEMO_RECOMMENDATIONS.map((recommendation, index) => (
                <li key={index} className="rounded-sm bg-white p-3 shadow-sm">
                  {recommendation}
                </li>
              ))}
            </ul>
            <Link
              href="/demo/contaia"
              className="mt-sm text-action focus-visible:ring-action inline-block text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2"
            >
              Preguntar a ContaIA →
            </Link>
          </Card>

          <Card>
            <h2 className="mb-sm text-foreground text-sm font-semibold">Resumen documental</h2>
            <dl className="gap-sm flex flex-col text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Procesados</dt>
                <dd className="text-foreground font-medium">31</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Pendientes</dt>
                <dd className="text-foreground font-medium">5</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">CFDI con alertas</dt>
                <dd className="text-risk font-medium">2</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
