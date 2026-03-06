import { useState } from 'react'
import Intro from './components/Intro'
import QuizStep from './components/QuizStep'
import Result from './components/Result'
import { QUESTIONS } from './data/questions'
import { getRecommendations } from './data/scoring'

export default function App() {
  const [step, setStep] = useState(-1) // -1 = Intro, 0-4 = Quiz, 5 = Result
  const [answers, setAnswers] = useState({})

  const handleStart = () => setStep(0)

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      setStep(5)
    }
  }

  const recommendations = step === 5 ? getRecommendations(answers) : []

  if (step === -1) {
    return <Intro onStart={handleStart} />
  }

  if (step === 5) {
    return <Result answers={answers} recommendations={recommendations} />
  }

  const question = QUESTIONS[step]
  return (
    <QuizStep
      question={question}
      stepIndex={step}
      totalSteps={QUESTIONS.length}
      answer={answers[question.id]}
      onAnswer={handleAnswer}
      onNext={handleNext}
    />
  )
}
