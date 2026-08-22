'use client';

import { Button, Card } from '@contaia/ui';
import { useState } from 'react';

import { SimpleBarChart } from '../../_components/simple-bar-chart';
import {
  DEMO_BALANCE_SHEET,
  DEMO_CASH_FLOW,
  DEMO_INCOME_STATEMENT,
  DEMO_MONTHLY_TREND,
} from '../../_lib/mock-data';
import { useToast } from '../../_lib/toast-context';
import type { DemoFinancialRow } from '../../_lib/types';

type Statement = 'resultados' | 'balance' | 'flujo';

const STATEMENTS: Array<{ id: Statement; label: string }> = [
  { id: 'resultados', label: 'Estado de resultados' },
  { id: 'balance', label: 'Balance general' },
  { id: 'flujo', label: 'Flujo de efectivo' },
];

const PERIODS = ['Julio 2026', 'Junio 2026', 'Mayo 2026'];

const DATA_BY_STATEMENT: Record<Statement, readonly DemoFinancialRow[]> = {
  resultados: DEMO_INCOME_STATEMENT,
  balance: DEMO_BALANCE_SHEET,
  flujo: DEMO_CASH_FLOW,
};

function formatMoney(value: number): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}$${Math.abs(value).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function FinancialStatementsView(): React.JSX.Element {
  const { showToast } = useToast();
  const [statement, setStatement] = useState<Statement>('resultados');
  const [period, setPeriod] = useState(PERIODS[0]);

  const rows = DATA_BY_STATEMENT[statement];

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-md flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-foreground text-xl font-semibold">Estados financieros</h1>
          <p className="text-muted-foreground text-sm">
            Simulación con datos de demostración — no representa cifras contables reales.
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

      <div className="mb-md border-border flex gap-1 border-b" role="tablist">
        {STATEMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={statement === item.id}
            onClick={() => setStatement(item.id)}
            className={`focus-visible:ring-action px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 ${
              statement === item.id
                ? 'border-action text-action border-b-2'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <Card className="mb-lg overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="border-border text-muted-foreground border-b text-xs uppercase">
            <tr>
              <th className="py-2 pr-3">Concepto</th>
              <th className="py-2 pr-3 text-right">{period}</th>
              <th className="py-2 pr-3 text-right">Periodo anterior</th>
              <th className="py-2 pr-3 text-right">Variación</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const variation =
                row.anterior !== 0
                  ? ((row.actual - row.anterior) / Math.abs(row.anterior)) * 100
                  : 0;
              return (
                <tr
                  key={row.concepto}
                  className={`border-border border-b last:border-0 ${row.esTotal ? 'font-semibold' : ''}`}
                >
                  <td className="text-foreground py-2 pr-3">{row.concepto}</td>
                  <td className="text-foreground py-2 pr-3 text-right tabular-nums">
                    {formatMoney(row.actual)}
                  </td>
                  <td className="text-muted-foreground py-2 pr-3 text-right tabular-nums">
                    {formatMoney(row.anterior)}
                  </td>
                  <td
                    className={`py-2 pr-3 text-right tabular-nums ${
                      variation >= 0 ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {variation >= 0 ? '+' : ''}
                    {variation.toFixed(1)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card className="mb-lg">
        <h2 className="text-foreground mb-1 text-sm font-semibold">Tendencia de ingresos</h2>
        <p className="mb-sm text-muted-foreground text-xs">
          Complementa la cifra exacta de la tabla — cifras en miles de MXN.
        </p>
        <SimpleBarChart
          data={[...DEMO_MONTHLY_TREND]}
          ariaLabel="Tendencia de ingresos de demostración"
        />
      </Card>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() => showToast('Exportación a PDF simulada.', 'success')}
        >
          Exportar PDF
        </Button>
        <Button
          variant="secondary"
          onClick={() => showToast('Exportación a Excel simulada.', 'success')}
        >
          Exportar Excel
        </Button>
      </div>
    </div>
  );
}
