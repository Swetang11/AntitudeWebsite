import { useMemo, useState } from 'react';
import { cn } from '../../../utils/cn';

interface TrafficChartProps {
  data: { label: string; value: number }[];
  className?: string;
}

export function TrafficChart({ data, className }: TrafficChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value));

  const points = useMemo(() => {
    const w = 100;
    const h = 60;
    return data.map((d, i) => ({
      x: (i / (data.length - 1)) * w,
      y: h - (d.value / max) * (h - 8) - 4,
      ...d,
    }));
  }, [data, max]);

  const linePath = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M0,60 L${points.map((p) => `${p.x},${p.y}`).join(' L')} L100,60 Z`;

  return (
    <div className={cn('relative', className)}>
      <svg viewBox="0 0 100 60" className="h-48 w-full sm:h-56" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#trafficGradient)" />
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={linePath}
        />
        {points.map((p, i) => (
          <circle
            key={p.label}
            cx={p.x}
            cy={p.y}
            r={hoveredIndex === i ? 1.8 : 0}
            fill="#3b82f6"
            className="transition-all duration-150"
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex">
        {data.map((d, i) => (
          <button
            key={d.label}
            type="button"
            className="flex-1 cursor-crosshair"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            aria-label={`${d.label}: ${d.value.toLocaleString()} views`}
          />
        ))}
      </div>

      {hoveredIndex !== null && (
        <div
          className="pointer-events-none absolute -top-2 z-10 rounded-lg bg-secondary-900 px-3 py-2 text-xs text-white shadow-lg dark:bg-secondary-700"
          style={{ left: `${(hoveredIndex / (data.length - 1)) * 100}%`, transform: 'translateX(-50%)' }}
        >
          <p className="font-medium">{data[hoveredIndex].label}</p>
          <p className="text-secondary-300">{data[hoveredIndex].value.toLocaleString()} views</p>
        </div>
      )}

      <div className="mt-2 flex justify-between text-xs text-secondary-400">
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}
