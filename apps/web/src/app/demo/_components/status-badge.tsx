import type { DemoDocumentStatus } from '../_lib/types';

const STATUS_LABEL: Record<DemoDocumentStatus, string> = {
  PROCESADO: 'Procesado',
  PROCESANDO: 'Procesando',
  PENDIENTE: 'Pendiente',
  ERROR: 'Error',
  REVISION_NECESARIA: 'Revisión necesaria',
};

const STATUS_CLASSES: Record<DemoDocumentStatus, string> = {
  PROCESADO: 'bg-success/10 text-success',
  PROCESANDO: 'bg-action/10 text-action',
  PENDIENTE: 'bg-muted-foreground/10 text-muted-foreground',
  ERROR: 'bg-danger/10 text-danger',
  REVISION_NECESARIA: 'bg-risk/10 text-risk',
};

export function StatusBadge({ status }: { status: DemoDocumentStatus }): React.JSX.Element {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}
