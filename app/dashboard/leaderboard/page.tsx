'use client'
import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase/config'
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore'

interface LeaderboardUser {
  id: string
  name: string
  xp: number
  streak: number
  quizCompleted: number
}

export default function LeaderboardPage() {
  const [users, setUsers] = useState<LeaderboardUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadLeaderboard = async () => {
      const q = query(collection(db, 'users'), orderBy('xp', 'desc'), limit(50))
      const snapshot = await getDocs(q)
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LeaderboardUser[]
      setUsers(data)
      setLoading(false)
    }
    loadLeaderboard()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading leaderboard...</div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🏆 Leaderboard</h1>
      
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
          <h2 className="font-semibold">Top Performers</h2>
        </div>
        
        <div className="divide-y">
          {users.map((user, index) => (
            <div key={user.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                  index === 0 ? 'bg-yellow-100 text-yellow-700' :
                  index === 1 ? 'bg-gray-100 text-gray-600' :
                  index === 2 ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-500'
                }`}>
                  #{index + 1}
                </div>
                <div className="text-2xl">{index === 0 ? '👑' : index === 1 ? '🥈' : index === 2 ? '🥉' : '📚'}</div>
                <div>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-sm text-gray-500">🔥 {user.streak || 0} hari streak</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-blue-600">{user.xp?.toLocaleString() || 0} XP</div>
                <div className="text-xs text-gray-400">total poin</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}