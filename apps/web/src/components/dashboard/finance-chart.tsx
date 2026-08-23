'use client';

import { useState } from 'react';

import type { FinanceChartPoint } from '@/lib/dashboard-mock-data';
import { DASHBOARD_COLORS } from '@/lib/dashboard-theme';

/**
 * Gráfica de área + línea de dos series (Ingresos/Egresos), SVG plano — sin
 * librería nueva. El tooltip (2026-08-23, alcance solo-frontend autorizado)
 * usa un `<rect>` transparente por punto como zona de hover — más simple y
 * predecible que rastrear la posición continua del mouse — y una tarjeta
 * HTML superpuesta (no `<foreignObject>`) posicionada como porcentaje del
 * ancho del `viewBox`, ya que el SVG se escala con `width="100%"`.
 */
interface FinanceChartProps {
  readonly data: readonly FinanceChartPoint[];
  readonly ariaLabel: string;
}

const CURRENCY_FORMATTER = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

export function FinanceChart({ data, ariaLabel }: FinanceChartProps): React.JSX.Element {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 640;
  const height = 220;
  const paddingBottom = 24;
  const paddingTop = 12;
  const paddingX = 12;
  const maxValue = Math.max(...data.map((point) => Math.max(point.ingresos, point.egresos)));
  const usableWidth = width - paddingX * 2;
  const usableHeight = height - paddingBottom - paddingTop;

  function pointsFor(key: 'ingresos' | 'egresos'): { x: number; y: number }[] {
    return data.map((point, index) => ({
      x: paddingX + (index / (data.length - 1)) * usableWidth,
      y: paddingTop + usableHeight - (point[key] / maxValue) * usableHeight,
    }));
  }

  const ingresosPoints = pointsFor('ingresos');
  const egresosPoints = pointsFor('egresos');
  const firstX = ingresosPoints[0]?.x ?? paddingX;
  const lastX = ingresosPoints.at(-1)?.x ?? width - paddingX;
  const lastIngresoPoint = ingresosPoints.at(-1);
  const toPath = (pts: { x: number; y: number }[]): string =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${toPath(ingresosPoints)} L${lastX.toFixed(1)},${height - paddingBottom} L${firstX.toFixed(1)},${height - paddingBottom} Z`;
  const gridLineCount = 3;
  const gridLines = Array.from({ length: gridLineCount }, (_, index) => {
    const y = paddingTop + (usableHeight / gridLineCount) * (index + 1);
    return { y };
  });
  const gradientId = 'finance-chart-area-gradient';

  const hoveredPoint = hoveredIndex !== null ? data[hoveredIndex] : undefined;
  const hoveredIngresoXY = hoveredIndex !== null ? ingresosPoints[hoveredIndex] : undefined;
  const hoveredEgresoXY = hoveredIndex !== null ? egresosPoints[hoveredIndex] : undefined;
  const hitWidth = data.length > 1 ? Math.max(usableWidth / (data.length - 1), 20) : usableWidth;

  return (
    <div className="relative">
      <div className="mb-2 flex items-center gap-4 text-xs font-medium">
        <span className="flex items-center gap-1.5" style={{ color: DASHBOARD_COLORS.mutedText }}>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: DASHBOARD_COLORS.accent }}
          />
          Ingresos
        </span>
        <span className="flex items-center gap-1.5" style={{ color: DASHBOARD_COLORS.mutedText }}>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: DASHBOARD_COLORS.egresosLine }}
          />
          Egresos
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={height}
        role="img"
        aria-label={ariaLabel}
        className="max-w-full"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <title>{ariaLabel}</title>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={DASHBOARD_COLORS.accent} stopOpacity="0.16" />
            <stop offset="100%" stopColor={DASHBOARD_COLORS.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {gridLines.map((line) => (
          <line
            key={line.y}
            x1={paddingX}
            x2={width - paddingX}
            y1={line.y}
            y2={line.y}
            stroke={DASHBOARD_COLORS.cardBorder}
            strokeWidth="1"
          />
        ))}
        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={toPath(egresosPoints)}
          fill="none"
          stroke={DASHBOARD_COLORS.egresosLine}
          strokeWidth="2"
        />
        <path
          d={toPath(ingresosPoints)}
          fill="none"
          stroke={DASHBOARD_COLORS.accent}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {lastIngresoPoint ? (
          <>
            <circle
              cx={lastIngresoPoint.x}
              cy={lastIngresoPoint.y}
              r="6"
              fill={DASHBOARD_COLORS.accent}
              opacity="0.16"
            />
            <circle
              cx={lastIngresoPoint.x}
              cy={lastIngresoPoint.y}
              r="3"
              fill={DASHBOARD_COLORS.cardBg}
              stroke={DASHBOARD_COLORS.accent}
              strokeWidth="2"
            />
          </>
        ) : null}
        {hoveredIngresoXY ? (
          <line
            x1={hoveredIngresoXY.x}
            x2={hoveredIngresoXY.x}
            y1={paddingTop}
            y2={height - paddingBottom}
            stroke={DASHBOARD_COLORS.cardBorder}
            strokeWidth="1"
          />
        ) : null}
        {hoveredIngresoXY ? (
          <circle
            cx={hoveredIngresoXY.x}
            cy={hoveredIngresoXY.y}
            r="3.5"
            fill={DASHBOARD_COLORS.cardBg}
            stroke={DASHBOARD_COLORS.accent}
            strokeWidth="2"
          />
        ) : null}
        {hoveredEgresoXY ? (
          <circle
            cx={hoveredEgresoXY.x}
            cy={hoveredEgresoXY.y}
            r="3.5"
            fill={DASHBOARD_COLORS.cardBg}
            stroke={DASHBOARD_COLORS.egresosLine}
            strokeWidth="2"
          />
        ) : null}
        {data.map((point, index) => (
          <text
            key={point.label}
            x={paddingX + (index / (data.length - 1)) * usableWidth}
            y={height - 6}
            textAnchor="middle"
            fontSize="10.5"
            fill={DASHBOARD_COLORS.fadedText}
          >
            {point.label}
          </text>
        ))}
        {data.map((point, index) => (
          <rect
            key={`hit-${point.label}`}
            x={paddingX + (index / (data.length - 1)) * usableWidth - hitWidth / 2}
            y={0}
            width={hitWidth}
            height={height}
            fill="transparent"
            onMouseEnter={() => setHoveredIndex(index)}
          />
        ))}
      </svg>

      {hoveredPoint && hoveredIngresoXY ? (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 flex flex-col gap-1 rounded-lg border px-3 py-2 text-[11.5px] shadow-lg"
          style={{
            left: `${(hoveredIngresoXY.x / width) * 100}%`,
            top: hoveredIngresoXY.y,
            transform: 'translate(-50%, calc(-100% - 10px))',
            backgroundColor: DASHBOARD_COLORS.cardBg,
            borderColor: DASHBOARD_COLORS.cardBorder,
          }}
        >
          <span className="font-bold" style={{ color: DASHBOARD_COLORS.headingText }}>
            {hoveredPoint.label}
          </span>
          <span className="flex items-center gap-1.5" style={{ color: DASHBOARD_COLORS.mutedText }}>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: DASHBOARD_COLORS.accent }}
            />
            Ingresos: {CURRENCY_FORMATTER.format(hoveredPoint.ingresos)}
          </span>
          <span className="flex items-center gap-1.5" style={{ color: DASHBOARD_COLORS.mutedText }}>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: DASHBOARD_COLORS.egresosLine }}
            />
            Egresos: {CURRENCY_FORMATTER.format(hoveredPoint.egresos)}
          </span>
        </div>
      ) : null}
    </div>
  );
}
