import { CONFIG } from '../config'
import { getInvestorProfile } from '../data/scoring'
import RegionCard from './RegionCard'

export default function Result({ answers, recommendations }) {
  const profile = getInvestorProfile(answers)
  const whatsappText = encodeURIComponent(
    `Здравствуйте, Алина. Прошёл тест AR Investment Radar. Мой профиль: ${profile}. Хочу детальный разбор.`
  )
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${whatsappText}`

  return (
    <div className="min-h-screen bg-white">
      {/* Хедер */}
      <header className="bg-navy px-6 py-4 flex items-center gap-3">
        <img src={CONFIG.logoSrc} alt="AR" className="h-10 w-auto" />
        <span className="font-serif text-ivory text-lg">Ваш анализ готов</span>
      </header>

      <main className="px-6 py-8 max-w-2xl mx-auto">
        {/* Профиль инвестора */}
        <div className="mb-6">
          <span className="inline-block px-3 py-1.5 rounded border-2 border-navy text-sand font-sans font-medium text-sm">
            {profile}
          </span>
        </div>

        {/* Рыночный снимок */}
        <div className="bg-ivoryDark border border-ivoryDeep rounded-lg px-4 py-3 mb-8 flex flex-wrap gap-4 justify-center text-sm text-textMid">
          <span>Ставка 4%</span>
          <span className="text-sage font-medium">Иерусалим +9.4%</span>
          <span>Prime 5.5%</span>
          <span>ТА минимум 25 лет</span>
        </div>

        {/* Заголовок */}
        <h2 className="font-serif text-xl font-semibold text-navy mb-6">
          Топ-3 региона под ваш профиль
        </h2>

        {/* Карточки регионов */}
        <div className="space-y-4 mb-10">
          {recommendations.map((rec, i) => (
            <RegionCard key={rec.id} regionId={rec.id} score={rec.score} rank={i} />
          ))}
        </div>

        {/* CTA блок */}
        <div className="bg-navy rounded-xl p-6 text-center">
          <h3 className="font-serif text-xl text-ivory mb-2">
            Хотите детальный разбор?
          </h3>
          <p className="font-sans text-sm text-ivory/80 mb-6">
            Алина анализирует ваш кейс лично — с учётом налогов, источника средств
            и текущих возможностей рынка.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ivory text-navy font-sans font-medium px-6 py-3 rounded-xl hover:bg-ivoryDark transition-colors"
          >
            📱 Написать в WhatsApp
          </a>
          <p className="font-sans text-xs text-ivory/50 mt-4">
            Обычно отвечает в течение 2-3 часов
          </p>
        </div>

        {/* Футер */}
        <footer className="mt-12 text-center">
          <p className="font-sans text-xs text-textLight">
            Alina Rayev · Investment Strategy · Февраль 2026
          </p>
        </footer>
      </main>
    </div>
  )
}
