interface Segment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: Segment[];
  centerLabel: string;
  centerValue: number;
  size?: number;
  innerRatio?: number;
}

export default function DonutChart({
  segments,
  centerLabel,
  centerValue,
  size = 140,
  innerRatio = 90 / 140,
}: DonutChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const strokeWidth = (size * (1 - innerRatio)) / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
      {/* Half-Donut */}
      <div 
        style={{ 
          position: 'relative', 
          width: `${size}px`, 
          height: `${(size / 2) + (strokeWidth / 2) + 10}px`, 
          flexShrink: 0,
          overflow: 'hidden'
        }}
      >
        <svg 
          width={size} 
          height={size} 
          viewBox={`0 0 ${size} ${size}`}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-bg-tertiary)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${Math.PI * radius} ${circumference}`}
            transform={`rotate(180 ${size / 2} ${size / 2})`}
            strokeLinecap="butt"
          />
          {/* Segments */}
          {segments.map((segment) => {
            const ratio = total > 0 ? segment.value / total : 0;
            const dashLength = ratio * Math.PI * radius;
            const rotation = 180 + (cumulativePercent * 180);
            cumulativePercent += ratio;
            return (
              <circle
                key={segment.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dashLength} ${circumference}`}
                transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
                strokeLinecap="butt"
              />
            );
          })}
        </svg>
        {/* Center label */}
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
        >
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: '-4px' }}>
            {centerLabel}
          </span>
          <span style={{ fontSize: '42px', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text-primary)', lineHeight: '1' }}>
            {centerValue}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-2)', marginLeft: 'var(--space-6)', minWidth: '120px' }}>
        {segments.map((segment) => {
          const pct = total > 0 ? Math.round((segment.value / total) * 100) : 0;
          return (
            <div key={segment.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: 'var(--radius-full)',
                    background: segment.color,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  {segment.label}
                </span>
              </div>
              <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
