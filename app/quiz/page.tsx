'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function QuizListPage() {
  const [quizzes] = useState([
    { id: 1, title: 'JavaScript Dasar', questions: 10, difficulty: 'Mudah', xp: 100 },
    { id: 2, title: 'React Hooks', questions: 15, difficulty: 'Sedang', xp: 200 },
    { id: 3, title: 'Next.js Fundamentals', questions: 12, difficulty: 'Sedang', xp: 250 },
    { id: 4, title: 'TypeScript', questions: 20, difficulty: 'Sulit', xp: 400 },
  ])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link href="/dashboard" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Kembali ke Dashboard
      </Link>
      
      <h1 className="text-3xl font-bold mb-6">📚 Pilih Quiz</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quizzes.map((quiz) => (
          <Link key={quiz.id} href={`/quiz/${quiz.id}`}>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">{quiz.title}</h2>
              <div className="flex gap-4 text-sm text-gray-500">
                <span>📝 {quiz.questions} soal</span>
                <span>🎯 {quiz.difficulty}</span>
                <span>⚡ {quiz.xp} XP</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}