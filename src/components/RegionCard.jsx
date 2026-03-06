import ScoreRing from './ScoreRing'
import { REGIONS } from '../data/regions'

const colorOrder = ['navy', 'sage', 'sand']

export default function RegionCard({ regionId, score, rank }) {
  const region = REGIONS[regionId]
  if (!region) return null

  const isPriority = rank === 0
  const signalColorClass = {
    sage: 'bg-sage/20 text-sage border-sage/30',
    sand: 'bg-sand/20 text-sand border-sand/30',
    navy: 'bg-navy/20 text-navy border-navy/30',
  }[region.signalColor] || 'bg-sage/20 text-sage border-sage/30'

  return (
    <div
      className={`rounded-xl p-5 transition-all duration-300 ${
        isPriority
          ? 'border-2 border-navy bg-white shadow-[0_4px_20px_rgba(27,58,92,0.12)]'
          : 'border border-ivoryDeep bg-ivoryDark'
      } ${rank === 0 ? 'card-1' : rank === 1 ? 'card-2' : 'card-3'} animate-[fadeIn_0.5s_ease_forwards] opacity-0`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {isPriority && (
            <span className="inline-block px-2.5 py-0.5 rounded text-xs font-medium bg-navy text-ivory mb-3">
              ПРИОРИТЕТ
            </span>
          )}
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-serif text-xl font-semibold text-navy">{region.name}</h3>
            <ScoreRing score={score} color={colorOrder[rank]} size={48} />
          </div>
          <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${signalColorClass} mb-3`}>
            {region.signal}
          </span>
          <p className="text-sm text-textMid mb-4">{region.desc}</p>
          <div className="grid grid-cols-3 gap-2 text-sm mb-3">
            <div>
              <div className="text-textLight text-xs">Рост</div>
              <div className="font-serif font-medium text-navy">{region.growth}</div>
            </div>
            <div>
              <div className="text-textLight text-xs">Цена</div>
              <div className="font-serif font-medium text-navy">{region.price}</div>
            </div>
            <div>
              <div className="text-textLight text-xs">Доход</div>
              <div className="font-serif font-medium text-navy">{region.yield}</div>
            </div>
          </div>
          <div className="text-xs text-textMid">
            <span className="text-textLight">Для кого: </span>
            {region.forWho}
          </div>
        </div>
      </div>
    </div>
  )
}
