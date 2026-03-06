import { useState } from 'react'
import ProgressBar from './ProgressBar'

export default function QuizStep({ question, stepIndex, totalSteps, answer, onAnswer, onNext }) {
  const [selected, setSelected] = useState(answer)

  const handleSelect = (optionId) => {
    setSelected(optionId)
    onAnswer(question.id, optionId)
  }

  const canProceed = selected !== null

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="px-6 py-6">
        <ProgressBar current={stepIndex} total={totalSteps} />

        <p className="font-sans text-xs text-sand uppercase tracking-wider mt-6 mb-2">
          Вопрос {stepIndex + 1} из {totalSteps}
        </p>
        <h2 className="font-serif text-2xl font-semibold text-navy mb-2">{question.title}</h2>
        <p className="font-sans text-sm text-textMid mb-8">{question.subtitle}</p>

        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = selected === option.id
            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-4 ${
                  isSelected
                    ? 'border-navy bg-[#F0F4F8] translate-x-1'
                    : 'border-ivoryDeep bg-white hover:border-sand hover:bg-[#FDF8F3]'
                }`}
              >
                <span className="text-2xl flex-shrink-0">{option.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-sans font-semibold text-chocolate">{option.label}</div>
                  <div className="font-sans text-sm text-textLight mt-0.5">{option.note}</div>
                </div>
                {isSelected && (
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-navy flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-ivory" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`w-full mt-8 py-4 rounded-xl font-sans font-medium transition-all duration-200 ${
            canProceed
              ? 'bg-navy text-ivory hover:bg-[#243d5c]'
              : 'bg-ivoryDeep text-textLight cursor-not-allowed'
          }`}
        >
          Далее
        </button>
      </div>
    </div>
  )
}
