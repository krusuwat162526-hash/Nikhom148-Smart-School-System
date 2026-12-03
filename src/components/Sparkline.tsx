import React from 'react';

interface SparklineProps {
  data: number[];
  color?: string;
  type?: 'bar' | 'line';
  className?: string;
}

export const Sparkline: React.FC<SparklineProps> = ({ 
  data, 
  color = '#38bdf8', 
  type = 'line',
  className = '' 
}) => {
  const width = 110;
  const height = 36;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;

  if (type === 'bar') {
    const barWidth = 6;
    const gap = (width - data.length * barWidth) / (data.length - 1);

    return (
      <svg width={width} height={height} className={`overflow-visible ${className}`}>
        <defs>
          <linearGradient id={`bar-grad-${color.replace('#', '')}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {data.map((val, idx) => {
          const barHeight = Math.max(4, ((val - min) / range) * (height - 6));
          const x = idx * (barWidth + gap);
          const y = height - barHeight;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={2}
              fill={`url(#bar-grad-${color.replace('#', '')})`}
              className="transition-all duration-300 hover:opacity-100"
            />
          );
        })}
      </svg>
    );
  }

  // Smooth line graph with SVG curve
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * (width - 8) + 4;
    const y = height - 4 - ((val - min) / range) * (height - 12);
    return { x, y };
  });

  // Create SVG path
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cX = (prev.x + curr.x) / 2;
    pathD += ` Q ${prev.x} ${prev.y}, ${cX} ${(prev.y + curr.y) / 2} T ${curr.x} ${curr.y}`;
  }

  const fillD = `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  const gradId = `line-grad-${color.replace('#', '')}`;

  return (
    <svg width={width} height={height} className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
        <filter id={`glow-${gradId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Area fill */}
      <path d={fillD} fill={`url(#${gradId})`} />

      {/* Glowing stroke line */}
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#glow-${gradId})`}
      />

      {/* Current point highlight */}
      <circle
        cx={points[points.length - 1].x}
        cy={points[points.length - 1].y}
        r="3"
        fill="#ffffff"
        stroke={color}
        strokeWidth="1.8"
      />
    </svg>
  );
};
