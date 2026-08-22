'use client';

import Link from 'next/link';

import { DEMO_CFDIS } from '../../_lib/mock-data';

const SEVERITY_DOT: Record<'INFO' | 'ADVERTENCIA' | 'RIESGO', string> = {
  INFO: 'bg-muted-foreground',
  ADVERTENCIA: 'bg-warning',
  RIESGO: 'bg-risk',
};

export function CfdiListView(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-foreground mb-1 text-xl font-semibold">CFDI</h1>
      <p className="mb-md text-muted-foreground text-sm">
        Comprobantes fiscales digitales extraídos de los documentos cargados (datos de
        demostración).
      </p>

      <div className="border-border overflow-x-auto rounded-md border bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-border bg-page text-muted-foreground border-b text-xs uppercase">
            <tr>
              <th className="px-3 py-2">Folio / UUID</th>
              <th className="px-3 py-2">Emisor</th>
              <th className="px-3 py-2">Fecha</th>
              <th className="px-3 py-2">Total</th>
              <th className="px-3 py-2">Alertas</th>
              <th className="px-3 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_CFDIS.map((cfdi) => {
              const worstSeverity = cfdi.alertas.some((alerta) => alerta.severidad === 'RIESGO')
                ? 'RIESGO'
                : cfdi.alertas.some((alerta) => alerta.severidad === 'ADVERTENCIA')
                  ? 'ADVERTENCIA'
                  : 'INFO';
              return (
                <tr key={cfdi.id} className="border-border hover:bg-page border-b last:border-0">
                  <td className="text-foreground px-3 py-3 font-mono text-xs">{cfdi.uuid}</td>
                  <td className="text-foreground max-w-[220px] truncate px-3 py-3">
                    {cfdi.emisor}
                  </td>
                  <td className="text-muted-foreground px-3 py-3">{cfdi.fecha.slice(0, 10)}</td>
                  <td className="text-foreground px-3 py-3 font-medium tabular-nums">
                    ${cfdi.total} {cfdi.moneda}
                  </td>
                  <td className="px-3 py-3">
                    <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                      <span className={`h-2 w-2 rounded-full ${SEVERITY_DOT[worstSeverity]}`} />
                      {cfdi.alertas.length}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <Link
                      href={`/demo/cfdi/${cfdi.id}`}
                      className="text-action font-medium hover:underline"
                    >
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
