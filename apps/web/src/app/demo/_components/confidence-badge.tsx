import type { DemoChatMessage } from '../_lib/types';

/**
 * Badge categórico de confianza de IA (docs/13_DESIGN_SYSTEM.md sección 27):
 * nunca un porcentaje, siempre una de estas tres categorías semánticas.
 */
type Confidence = NonNullable<DemoChatMessage['confianza']>;

const LABEL: Record<Confidence, string> = {
  APROBADO: 'Aprobado',
  REQUIERE_REVISION: 'Requiere revisión',
  FUNDAMENTO_INSUFICIENTE: 'Fundamento insuficiente',
};

const CLASSES: Record<Confidence, string> = {
  APROBADO: 'bg-success/10 text-success',
  REQUIERE_REVISION: 'bg-risk/10 text-risk',
  FUNDAMENTO_INSUFICIENTE: 'bg-warning/10 text-warning',
};

export function ConfidenceBadge({ confidence }: { confidence: Confidence }): React.JSX.Element {
  return (
    <span
      className={`inline-flex rounded-sm px-2 py-0.5 text-xs font-medium ${CLASSES[confidence]}`}
    >
      {LABEL[confidence]}
    </span>
  );
}
