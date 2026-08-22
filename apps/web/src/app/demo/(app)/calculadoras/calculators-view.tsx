'use client';

import { Button, Card, FormField, Input } from '@contaia/ui';
import { useMemo, useState } from 'react';

import { useToast } from '../../_lib/toast-context';

const OTHER_CALCULATORS = [
  {
    id: 'retenciones',
    label: 'Retenciones',
    description: 'Cálculo de retenciones de IVA e ISR por proveedor.',
  },
  {
    id: 'pago-provisional',
    label: 'Pago provisional',
    description: 'Estimación mensual de ISR para personas morales y físicas.',
  },
  {
    id: 'actualizacion',
    label: 'Actualización y recargos',
    description: 'Actualización de contribuciones e INPC.',
  },
  {
    id: 'depreciacion',
    label: 'Depreciación',
    description: 'Depreciación fiscal de activos fijos por tipo de bien.',
  },
  {
    id: 'nomina',
    label: 'Nómina básica',
    description: 'Cálculo simplificado de percepciones y deducciones de nómina.',
  },
];

const DEFAULT_IVA_RATE = 0.16;

export function CalculatorsView(): React.JSX.Element {
  const { showToast } = useToast();
  const [importeBase, setImporteBase] = useState('');
  const [tasa, setTasa] = useState(DEFAULT_IVA_RATE);

  const parsedBase = Number(importeBase.replace(/,/g, ''));
  const isValid = importeBase.trim() !== '' && !Number.isNaN(parsedBase) && parsedBase >= 0;

  const { iva, total } = useMemo(() => {
    if (!isValid) return { iva: 0, total: 0 };
    const ivaCalculado = parsedBase * tasa;
    return { iva: ivaCalculado, total: parsedBase + ivaCalculado };
  }, [isValid, parsedBase, tasa]);

  function handleClear(): void {
    setImporteBase('');
    setTasa(DEFAULT_IVA_RATE);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-foreground mb-1 text-xl font-semibold">Calculadoras fiscales</h1>
      <p className="mb-md text-muted-foreground text-sm">
        Herramientas de apoyo — los resultados son una simulación y no sustituyen un cálculo fiscal
        definitivo.
      </p>

      <Card className="mb-lg">
        <h2 className="text-foreground mb-1 text-sm font-semibold">Calculadora de IVA</h2>
        <p className="mb-md text-muted-foreground text-xs">
          Simulación — no es un cálculo fiscal definitivo.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FormField label="Importe base (MXN)" htmlFor="importe-base">
            <Input
              id="importe-base"
              inputMode="decimal"
              placeholder="0.00"
              value={importeBase}
              onChange={(event) => setImporteBase(event.target.value)}
            />
          </FormField>

          <FormField label="Tasa de IVA" htmlFor="tasa-iva">
            <select
              id="tasa-iva"
              value={tasa}
              onChange={(event) => setTasa(Number(event.target.value))}
              className="border-border bg-surface px-sm text-foreground focus:ring-action h-10 w-full rounded-sm border text-sm focus:outline-none focus:ring-2"
            >
              <option value={0.16}>16% — Tasa general</option>
              <option value={0.08}>8% — Región fronteriza</option>
              <option value={0}>0% — Tasa exenta</option>
            </select>
          </FormField>
        </div>

        <div className="mt-md grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ResultBox label="Importe base" value={isValid ? parsedBase : 0} />
          <ResultBox label="IVA" value={iva} />
          <ResultBox label="Total" value={total} emphasized />
        </div>

        <div className="mt-md flex gap-2">
          <Button
            variant="primary"
            disabled={!isValid}
            onClick={() => showToast('Cálculo actualizado.', 'success')}
          >
            Calcular
          </Button>
          <Button variant="secondary" onClick={handleClear}>
            Limpiar
          </Button>
        </div>
      </Card>

      <h2 className="mb-sm text-foreground text-sm font-semibold">Otras calculadoras</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OTHER_CALCULATORS.map((calculator) => (
          <button
            key={calculator.id}
            type="button"
            onClick={() => showToast('Función disponible próximamente.', 'info')}
            className="border-border hover:border-action focus-visible:ring-action rounded-md border bg-white p-4 text-left focus-visible:outline-none focus-visible:ring-2"
          >
            <p className="text-foreground text-sm font-semibold">{calculator.label}</p>
            <p className="text-muted-foreground mt-1 text-xs">{calculator.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultBox({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: number;
  emphasized?: boolean;
}): React.JSX.Element {
  return (
    <div
      className={`rounded-sm border p-3 ${emphasized ? 'border-action bg-action/5' : 'border-border bg-page'}`}
    >
      <p className="text-muted-foreground text-xs">{label}</p>
      <p
        className={`text-lg font-semibold tabular-nums ${emphasized ? 'text-action' : 'text-foreground'}`}
      >
        ${value.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
    </div>
  );
}
