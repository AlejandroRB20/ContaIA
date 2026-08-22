'use client';

import { Button, Card } from '@contaia/ui';
import Link from 'next/link';
import { useState } from 'react';

import { EmptyState } from '../../../_components/empty-state';
import type { DemoCfdi, DemoCfdiAlertSeverity } from '../../../_lib/types';

type Tab = 'resumen' | 'conceptos' | 'impuestos' | 'analisis';

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'conceptos', label: 'Conceptos' },
  { id: 'impuestos', label: 'Impuestos' },
  { id: 'analisis', label: 'Análisis' },
];

const ALERT_CLASSES: Record<DemoCfdiAlertSeverity, string> = {
  INFO: 'border-border bg-page text-muted-foreground',
  ADVERTENCIA: 'border-warning/40 bg-warning/10 text-warning',
  RIESGO: 'border-risk/40 bg-risk/10 text-risk',
};

export function CfdiDetailView({ cfdi }: { cfdi: DemoCfdi | null }): React.JSX.Element {
  const [tab, setTab] = useState<Tab>('resumen');

  if (!cfdi) {
    return (
      <div className="mx-auto max-w-2xl">
        <EmptyState
          title="CFDI no encontrado"
          description="Este comprobante de demostración no existe. Vuelve al listado para elegir otro."
        />
        <div className="mt-md text-center">
          <Link href="/demo/cfdi" className="text-action text-sm font-medium hover:underline">
            ← Volver a CFDI
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/demo/cfdi" className="text-action text-sm font-medium hover:underline">
        ← Volver a CFDI
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-foreground font-mono text-lg font-semibold">{cfdi.uuid}</h1>
          <p className="text-muted-foreground text-sm">
            {cfdi.tipoComprobante} · {cfdi.fecha}
          </p>
        </div>
        <Link href="/demo/contaia">
          <Button variant="secondary">Preguntar a ContaIA</Button>
        </Link>
      </div>

      {cfdi.alertas.length > 0 ? (
        <div className="gap-sm mt-md flex flex-col">
          {cfdi.alertas.map((alerta, index) => (
            <div
              key={index}
              className={`rounded-sm border px-3 py-2 text-sm ${ALERT_CLASSES[alerta.severidad]}`}
            >
              {alerta.mensaje}
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-md grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Card>
          <h2 className="text-muted-foreground mb-2 text-xs font-semibold uppercase">Emisor</h2>
          <p className="text-foreground text-sm font-medium">{cfdi.emisor}</p>
          <p className="text-muted-foreground text-xs">RFC {cfdi.rfcEmisor}</p>
        </Card>
        <Card>
          <h2 className="text-muted-foreground mb-2 text-xs font-semibold uppercase">Receptor</h2>
          <p className="text-foreground text-sm font-medium">{cfdi.receptor}</p>
          <p className="text-muted-foreground text-xs">RFC {cfdi.rfcReceptor}</p>
        </Card>
      </div>

      <div className="mt-md border-border border-b">
        <div className="flex gap-1" role="tablist" aria-label="Secciones del CFDI">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`focus-visible:ring-action px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 ${
                tab === item.id
                  ? 'border-action text-action border-b-2'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-md">
        {tab === 'resumen' ? (
          <Card>
            <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="text-foreground font-medium tabular-nums">${cfdi.subtotal}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Impuestos</dt>
                <dd className="text-foreground font-medium tabular-nums">${cfdi.totalImpuestos}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Total</dt>
                <dd className="text-foreground font-medium tabular-nums">
                  ${cfdi.total} {cfdi.moneda}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Moneda</dt>
                <dd className="text-foreground font-medium">{cfdi.moneda}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tipo de comprobante</dt>
                <dd className="text-foreground font-medium">{cfdi.tipoComprobante}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Documento origen</dt>
                <dd className="text-foreground truncate font-medium">{cfdi.documentoNombre}</dd>
              </div>
            </dl>
          </Card>
        ) : null}

        {tab === 'conceptos' ? (
          <Card className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-border text-muted-foreground border-b text-xs uppercase">
                <tr>
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Descripción</th>
                  <th className="py-2 pr-3">Cantidad</th>
                  <th className="py-2 pr-3">Valor unitario</th>
                  <th className="py-2 pr-3">Importe</th>
                </tr>
              </thead>
              <tbody>
                {cfdi.conceptos.map((concepto) => (
                  <tr key={concepto.position} className="border-border border-b last:border-0">
                    <td className="text-muted-foreground py-2 pr-3">{concepto.position}</td>
                    <td className="text-foreground py-2 pr-3">{concepto.descripcion}</td>
                    <td className="text-foreground py-2 pr-3 tabular-nums">
                      {concepto.cantidad} {concepto.claveUnidad}
                    </td>
                    <td className="text-foreground py-2 pr-3 tabular-nums">
                      ${concepto.valorUnitario}
                    </td>
                    <td className="text-foreground py-2 pr-3 font-medium tabular-nums">
                      ${concepto.importe}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        ) : null}

        {tab === 'impuestos' ? (
          <div className="gap-md flex flex-col">
            <Card>
              <h2 className="text-foreground mb-2 text-sm font-semibold">Impuestos trasladados</h2>
              <TaxTable
                taxes={cfdi.impuestosComprobante.filter((tax) => tax.tipo === 'TRASLADADO')}
              />
            </Card>
            <Card>
              <h2 className="text-foreground mb-2 text-sm font-semibold">Impuestos retenidos</h2>
              <TaxTable
                taxes={cfdi.impuestosComprobante.filter((tax) => tax.tipo === 'RETENIDO')}
                emptyLabel="Este comprobante no tiene impuestos retenidos a nivel comprobante."
              />
            </Card>
          </div>
        ) : null}

        {tab === 'analisis' ? (
          <Card>
            <h2 className="text-foreground mb-2 text-sm font-semibold">
              Análisis de ContaIA (demo)
            </h2>
            <p className="text-muted-foreground text-sm">
              {cfdi.alertas.length > 0
                ? 'Este comprobante tiene observaciones que conviene revisar antes de contabilizarlo.'
                : 'No se detectaron observaciones en este comprobante.'}
            </p>
            <ul className="gap-xs mt-3 flex flex-col text-sm">
              <li className="text-foreground">
                • {cfdi.conceptos.length} concepto(s), {cfdi.impuestosComprobante.length} línea(s)
                de impuesto a nivel comprobante.
              </li>
              <li className="text-foreground">
                • Tasa efectiva de impuestos:{' '}
                {(
                  (Number(cfdi.totalImpuestos.replace(/,/g, '')) /
                    Number(cfdi.subtotal.replace(/,/g, ''))) *
                  100
                ).toFixed(1)}
                %
              </li>
            </ul>
          </Card>
        ) : null}
      </div>
    </div>
  );
}

function TaxTable({
  taxes,
  emptyLabel,
}: {
  taxes: DemoCfdi['impuestosComprobante'];
  emptyLabel?: string;
}): React.JSX.Element {
  if (taxes.length === 0) {
    return <p className="text-muted-foreground text-sm">{emptyLabel ?? 'Sin registros.'}</p>;
  }
  return (
    <table className="w-full text-left text-sm">
      <thead className="border-border text-muted-foreground border-b text-xs uppercase">
        <tr>
          <th className="py-2 pr-3">Impuesto</th>
          <th className="py-2 pr-3">Factor</th>
          <th className="py-2 pr-3">Tasa/Cuota</th>
          <th className="py-2 pr-3">Base</th>
          <th className="py-2 pr-3">Importe</th>
        </tr>
      </thead>
      <tbody>
        {taxes.map((tax, index) => (
          <tr key={index} className="border-border border-b last:border-0">
            <td className="text-foreground py-2 pr-3">{tax.impuesto}</td>
            <td className="text-muted-foreground py-2 pr-3">{tax.tipoFactor}</td>
            <td className="text-foreground py-2 pr-3 tabular-nums">{tax.tasaOCuota ?? '—'}</td>
            <td className="text-foreground py-2 pr-3 tabular-nums">
              {tax.base ? `$${tax.base}` : '—'}
            </td>
            <td className="text-foreground py-2 pr-3 font-medium tabular-nums">
              {tax.importe ? `$${tax.importe}` : '—'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
