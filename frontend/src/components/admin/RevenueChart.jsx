import { formatPrice } from "../../lib/format.js";

export default function RevenueChart({ data }) {
  if (!data?.length) return null;

  const width = 720;
  const height = 260;
  const pad = { top: 18, right: 18, bottom: 34, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const maxRevenue = Math.max(...data.map((point) => point.revenue), 1);

  const points = data.map((point, index) => {
    const x = pad.left + (index / Math.max(data.length - 1, 1)) * innerW;
    const y =
      pad.top + innerH - (point.revenue / maxRevenue) * innerH;
    return { ...point, x, y };
  });

  const line = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const area = `${line} L ${points.at(-1).x} ${pad.top + innerH} L ${points[0].x} ${pad.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4 text-[11px] text-[rgb(51 51 51 / 0.55)]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand" />
          Revenue
        </span>
        <span className="text-[rgb(51 51 51 / 0.35)]">Last 12 months</span>
      </div>
      <div className="w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Revenue over the last 12 months"
        >
          <defs>
            <linearGradient id="admin-revenue-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b75e45" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#b75e45" stopOpacity="0" />
            </linearGradient>
          </defs>

          {ticks.map((tick) => {
            const y = pad.top + innerH - tick * innerH;
            const value = Math.round(maxRevenue * tick);
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="#e0e0e0"
                  strokeDasharray={tick === 0 ? "0" : "4 6"}
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="rgb(51 51 51 / 0.4)"
                >
                  {value >= 1000 ? `$${Math.round(value / 1000)}k` : `$${value}`}
                </text>
              </g>
            );
          })}

          <path d={area} fill="url(#admin-revenue-fill)" />
          <path
            d={line}
            fill="none"
            stroke="#b75e45"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => {
            const showLabel = index % 2 === 0 || index === points.length - 1;
            return (
              <g key={point.label}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="3.5"
                  fill="#ffffff"
                  stroke="#b75e45"
                  strokeWidth="2"
                >
                  <title>{`${point.label}: ${formatPrice(point.revenue)}`}</title>
                </circle>
                {showLabel ? (
                  <text
                    x={point.x}
                    y={height - 12}
                    textAnchor="middle"
                    fontSize="10"
                    fill="rgb(51 51 51 / 0.4)"
                  >
                    {point.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
