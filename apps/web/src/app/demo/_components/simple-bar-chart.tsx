/**
 * Gráfica de barras mínima construida con SVG plano — sin librería de
 * gráficas (docs/13_DESIGN_SYSTEM.md sección 23: barras para comparación
 * entre categorías; sin efectos 3D). No se instaló ninguna dependencia
 * nueva solo para esta gráfica, conforme al alcance del prototipo.
 */
interface SimpleBarChartProps {
  readonly data: readonly { mes: string; valor: number }[];
  readonly ariaLabel: string;
}

export function SimpleBarChart({ data, ariaLabel }: SimpleBarChartProps): React.JSX.Element {
  const width = 560;
  const height = 200;
  const paddingBottom = 28;
  const paddingTop = 12;
  const maxValue = Math.max(...data.map((point) => point.valor));
  const barWidth = width / data.length - 16;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height={height}
      role="img"
      aria-label={ariaLabel}
      className="max-w-full"
    >
      <title>{ariaLabel}</title>
      {data.map((point, index) => {
        const barHeight = ((height - paddingBottom - paddingTop) * point.valor) / maxValue;
        const x = index * (width / data.length) + 8;
        const y = height - paddingBottom - barHeight;
        return (
          <g key={point.mes}>
            <rect x={x} y={y} width={barWidth} height={barHeight} rx={4} fill="#2F6FED" />
            <text
              x={x + barWidth / 2}
              y={height - 8}
              textAnchor="middle"
              fontSize="11"
              fill="#5B6472"
            >
              {point.mes}
            </text>
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" fontSize="10" fill="#101828">
              {(point.valor / 1000).toFixed(0)}k
            </text>
          </g>
        );
      })}
    </svg>
  );
}
