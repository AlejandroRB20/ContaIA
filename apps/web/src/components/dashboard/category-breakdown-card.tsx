import type { CategoryBreakdownItem } from '@/lib/dashboard-mock-data';
import { DASHBOARD_CATEGORY_COLORS, DASHBOARD_COLORS } from '@/lib/dashboard-theme';

interface CategoryBreakdownCardProps {
  readonly title: string;
  readonly totalLabel: string;
  readonly items: readonly CategoryBreakdownItem[];
}

const CURRENCY_FORMATTER = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

const SIZE = 140;
const STROKE_WIDTH = 22;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const CENTER = SIZE / 2;

/**
 * Dona con leyenda lateral — patrón "Asset Allocation" (2026-08-23, alcance
 * solo-frontend autorizado). SVG hecho a mano, sin librería nueva, siguiendo
 * el mismo criterio que `finance-chart.tsx`. `items` decide el color de
 * cada segmento por índice sobre `DASHBOARD_CATEGORY_COLORS` — el mock data
 * no lleva color propio, es una decisión puramente visual.
 */
export function CategoryBreakdownCard({
  title,
  totalLabel,
  items,
}: CategoryBreakdownCardProps): React.JSX.Element {
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  let cumulative = 0;
  const segments = items.map((item, index) => {
    const percent = total > 0 ? item.amount / total : 0;
    const dash = percent * CIRCUMFERENCE;
    const offset = CIRCUMFERENCE * (1 - cumulative);
    cumulative += percent;
    return {
      ...item,
      percent,
      dash,
      offset,
      color: DASHBOARD_CATEGORY_COLORS[index % DASHBOARD_CATEGORY_COLORS.length],
    };
  });

  return (
    <div
      className="flex flex-col gap-4 rounded-xl border p-5"
      style={{
        backgroundColor: DASHBOARD_COLORS.cardBg,
        borderColor: DASHBOARD_COLORS.cardBorder,
        boxShadow: DASHBOARD_COLORS.cardShadow,
      }}
    >
      <h2 className="text-[13px] font-bold" style={{ color: DASHBOARD_COLORS.headingText }}>
        {title}
      </h2>

      <div className="flex flex-wrap items-center gap-6">
        <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            role="img"
            aria-label={title}
          >
            <title>{title}</title>
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke={DASHBOARD_COLORS.cardBorder}
              strokeWidth={STROKE_WIDTH}
            />
            {segments.map((segment) => (
              <circle
                key={segment.id}
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={`${segment.dash} ${CIRCUMFERENCE - segment.dash}`}
                strokeDashoffset={segment.offset}
                transform={`rotate(-90 ${CENTER} ${CENTER})`}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-[14px] font-extrabold tabular-nums"
              style={{ color: DASHBOARD_COLORS.headingText }}
            >
              {CURRENCY_FORMATTER.format(total)}
            </span>
            <span className="text-[9.5px]" style={{ color: DASHBOARD_COLORS.fadedText }}>
              {totalLabel}
            </span>
          </div>
        </div>

        <ul className="flex min-w-[180px] flex-1 flex-col gap-2">
          {segments.map((segment) => (
            <li key={segment.id} className="flex items-center justify-between gap-3 text-[12px]">
              <span
                className="flex items-center gap-2 truncate"
                style={{ color: DASHBOARD_COLORS.mutedText }}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="truncate">{segment.label}</span>
              </span>
              <span
                className="shrink-0 text-right font-semibold"
                style={{ color: DASHBOARD_COLORS.headingText }}
              >
                {Math.round(segment.percent * 100)}%
                <span className="ml-1 font-normal" style={{ color: DASHBOARD_COLORS.fadedText }}>
                  · {CURRENCY_FORMATTER.format(segment.amount)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
