import type { DashboardKpi } from '@/lib/dashboard-mock-data';
import { DASHBOARD_COLORS } from '@/lib/dashboard-theme';

export function KpiCard({ kpi }: { kpi: DashboardKpi }): React.JSX.Element {
  const isUp = kpi.deltaTone === 'up';
  const deltaColor = isUp ? DASHBOARD_COLORS.success : DASHBOARD_COLORS.danger;
  const deltaTint = isUp ? DASHBOARD_COLORS.successTint : DASHBOARD_COLORS.dangerTint;

  return (
    <div
      className="flex flex-col gap-2.5 rounded-xl border p-4"
      style={{
        backgroundColor: DASHBOARD_COLORS.cardBg,
        borderColor: DASHBOARD_COLORS.cardBorder,
        boxShadow: DASHBOARD_COLORS.cardShadow,
      }}
    >
      <div className="flex items-center gap-1.5">
        <span
          className="text-[11px] font-semibold uppercase"
          style={{ color: DASHBOARD_COLORS.mutedText, letterSpacing: '0.04em' }}
        >
          {kpi.label}
        </span>
        {kpi.helpText ? (
          <span
            title={kpi.helpText}
            aria-label={kpi.helpText}
            className="flex h-3.5 w-3.5 shrink-0 cursor-help items-center justify-center rounded-full text-[9px] font-bold"
            style={{ backgroundColor: DASHBOARD_COLORS.accentTint, color: DASHBOARD_COLORS.accent }}
          >
            i
          </span>
        ) : null}
      </div>
      <span
        className="font-extrabold tabular-nums"
        style={{ color: DASHBOARD_COLORS.headingText, fontSize: '22px', letterSpacing: '-0.01em' }}
      >
        {kpi.value}
      </span>
      {kpi.delta ? (
        <div className="flex items-center gap-1.5">
          <span
            className="rounded-full px-1.5 py-0.5 text-[11px] font-bold"
            style={{ backgroundColor: deltaTint, color: deltaColor }}
          >
            {kpi.delta}
          </span>
          <span className="text-[11px]" style={{ color: DASHBOARD_COLORS.fadedText }}>
            {kpi.deltaCaption ?? 'vs. mes anterior'}
          </span>
        </div>
      ) : null}
    </div>
  );
}
