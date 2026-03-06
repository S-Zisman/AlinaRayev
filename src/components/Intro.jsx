import { CONFIG } from '../config'

export default function Intro({ onStart }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Верхний бар */}
      <header className="bg-navy px-6 py-4 flex items-center gap-3">
        <img src={CONFIG.logoSrc} alt="AR" className="h-10 w-auto" />
        <span className="font-serif text-ivory text-lg">Alina Rayev · Investment Strategy</span>
      </header>
      <div className="h-0.5 bg-sand" />

      {/* Центр */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <span className="inline-block px-3 py-1 rounded-full bg-ivoryDark border border-ivoryDeep text-textMid text-sm mb-6">
          Данные обновлены · Февраль 2026
        </span>

        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-navy text-center mb-4 max-w-2xl">
          Какой регион подходит<br />вашему капиталу?
        </h1>

        <p className="font-sans text-base text-textMid text-center mb-8 max-w-md">
          5 вопросов. Персональный анализ<br />
          на основе текущих данных рынка Израиля.
        </p>

        {/* Плитки с данными */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 w-full max-w-2xl">
          {[
            { label: 'Ставка ЦБ', value: '4.0%', positive: false },
            { label: 'Иерусалим', value: '+9.4%', positive: true },
            { label: 'Торг в ТА', value: 'до -12%', positive: false },
            { label: 'Prime', value: '5.5%', positive: false },
          ].map((tile) => (
            <div
              key={tile.label}
              className="bg-ivoryDark border border-ivoryDeep rounded-lg p-4 text-center"
            >
              <div className={`font-serif text-xl font-semibold ${tile.positive ? 'text-sage' : 'text-navy'}`}>
                {tile.value}
              </div>
              <div className="font-sans text-xs text-textLight mt-1">{tile.label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="bg-navy text-ivory font-sans font-medium px-8 py-4 rounded-xl hover:bg-[#243d5c] transition-colors duration-200"
        >
          Начать анализ →
        </button>

        <p className="font-sans text-xs text-textLight mt-4">
          Занимает 2 минуты · Бесплатно
        </p>
      </main>
    </div>
  )
}
