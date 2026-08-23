import { Card } from '@contaia/ui';

import type { DemoQuickIndicator } from '../_lib/types';

const TONE_TEXT: Record<NonNullable<DemoQuickIndicator['tono']>, string> = {
  neutral: 'text-muted-foreground',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

const TREND_SYMBOL: Record<NonNullable<DemoQuickIndicator['tendencia']>, string> = {
  up: '↑',
  down: '↓',
  flat: '→',
};

export function StatCard({ indicator }: { indicator: DemoQuickIndicator }): React.JSX.Element {
  const toneClass = TONE_TEXT[indicator.tono ?? 'neutral'];

  return (
    <Card className="p-md flex flex-col gap-1">
      <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
        {indicator.etiqueta}
      </span>
      <span className="text-foreground text-2xl font-semibold tabular-nums">{indicator.valor}</span>
      {indicator.variacion ? (
        <span className={`text-xs font-medium ${toneClass}`}>
          {indicator.tendencia ? (
            <span aria-hidden="true">{TREND_SYMBOL[indicator.tendencia]} </span>
          ) : null}
          {indicator.variacion}
        </span>
      ) : null}
    </Card>
  );
}
