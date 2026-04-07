'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function QuizEnginePage() {
  const { id } = useParams()
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [showResult, setShowResult] = useState(false)

  const questions = {
    1: [
      { text: 'Apa kepanjangan dari JavaScript?', options: ['Java Script', 'Just Script', 'Tidak ada kepanjangan', 'Java Super'], correct: 2 },
      { text: 'Manakah yang termasuk tipe data primitif di JavaScript?', options: ['Object', 'Array', 'String', 'Function'], correct: 2 },
    ],
    2: [
      { text: 'Hook untuk state di React?', options: ['useEffect', 'useState', 'useContext', 'useReducer'], correct: 1 },
      { text: 'Hook untuk side effect?', options: ['useState', 'useEffect', 'useCallback', 'useMemo'], correct: 1 },
    ],
  } as any

  const currentQuestions = questions[id as string] || questions[1]
  const question = currentQuestions[currentQuestion]

  const handleAnswer = (selectedIndex: number) => {
    if (selectedIndex === question.correct) {
      setScore(score + 10)
      if (currentQuestion + 1 < currentQuestions.length) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResult(true)
      }
    } else {
      setLives(lives - 1)
      if (lives <= 1) {
        setShowResult(true)
      }
    }
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">{lives > 0 ? '🎉' : '😢'}</div>
          <h1 className="text-2xl font-bold mb-2">Quiz Selesai!</h1>
          <p className="text-gray-600 mb-4">Skor: {score} / {currentQuestions.length * 10}</p>
          <p className="text-gray-600 mb-6">XP Didapat: {score}</p>
          <Link href="/quiz" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Kembali ke Quiz
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between mb-6">
          <Link href="/quiz" className="text-blue-600">← Kembali</Link>
          <div>❤️ {lives} | ⚡ {score} XP</div>
        </div>
        
        <div className="bg-white rounded-xl p-8 shadow">
          <div className="text-sm text-gray-500 mb-4">
            Soal {currentQuestion + 1} / {currentQuestions.length}
          </div>
          <h2 className="text-xl font-semibold mb-6">{question.text}</h2>
          
          <div className="space-y-3">
            {question.options.map((opt: string, idx: number) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="w-full text-left p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-300 transition"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}