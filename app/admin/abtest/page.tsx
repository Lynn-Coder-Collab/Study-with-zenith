'use client'
import { useState } from 'react'

interface ABTest {
  id: number
  name: string
  variantA: string
  variantB: string
  winner: 'A' | 'B' | null
  participants: number
}

export default function ABTestPage() {
  const [tests, setTests] = useState<ABTest[]>([
    { id: 1, name: 'Dashboard Layout', variantA: 'Grid', variantB: 'List', winner: null, participants: 234 },
    { id: 2, name: 'Quiz Timer', variantA: '30 sec', variantB: '45 sec', winner: 'B', participants: 456 },
  ])

  const setWinner = (id: number, winner: 'A' | 'B') => {
    setTests(tests.map(t => t.id === id ? { ...t, winner } : t))
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">🧪 A/B Test Experiments</h1>
      
      <div className="space-y-4">
        {tests.map((test) => (
          <div key={test.id} className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4">{test.name}</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-green-400 text-sm mb-1">Variant A</div>
                <div className="text-white font-semibold">{test.variantA}</div>
                <div className="text-gray-400 text-sm mt-2">Participants: {Math.floor(test.participants / 2)}</div>
              </div>
              <div className="bg-gray-700 p-4 rounded-lg">
                <div className="text-blue-400 text-sm mb-1">Variant B</div>
                <div className="text-white font-semibold">{test.variantB}</div>
                <div className="text-gray-400 text-sm mt-2">Participants: {Math.floor(test.participants / 2)}</div>
              </div>
            </div>
            
            <div className="flex gap-3 mb-4">
              <button
                onClick={() => setWinner(test.id, 'A')}
                className={`px-4 py-2 rounded-lg ${test.winner === 'A' ? 'bg-green-600' : 'bg-gray-600'} text-white`}
              >
                Set A as Winner
              </button>
              <button
                onClick={() => setWinner(test.id, 'B')}
                className={`px-4 py-2 rounded-lg ${test.winner === 'B' ? 'bg-green-600' : 'bg-gray-600'} text-white`}
              >
                Set B as Winner
              </button>
            </div>
            
            {test.winner && (
              <div className="p-2 bg-green-600/20 border border-green-600 rounded-lg text-green-400 text-sm">
                🏆 Winner: Variant {test.winner}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}