export default function ScoreRing({ score, color = 'navy', size = 56 }) {
  const strokeWidth = 4
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const colorMap = {
    navy: 'var(--navy)',
    sage: 'var(--sage)',
    sand: 'var(--sand)',
  }
  const strokeColor = colorMap[color] || colorMap.navy

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--ivoryDeep)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <span
        className="absolute font-serif font-semibold text-navy"
        style={{ fontSize: size * 0.28 }}
      >
        {score}
      </span>
    </div>
  )
}
