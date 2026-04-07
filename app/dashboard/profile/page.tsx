'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getUser } from '@/services/userService'

export default function ProfilePage() {
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userId = localStorage.getItem('userId')
    if (!userId) {
      router.push('/')
      return
    }
    
    const loadData = async () => {
      const data = await getUser(userId)
      setUserData(data)
      setLoading(false)
    }
    loadData()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading profile...</div>
      </div>
    )
  }

  const stats = [
    { label: 'Total XP', value: userData?.xp || 0, icon: '⚡' },
    { label: 'Streak', value: `${userData?.streak || 0} hari`, icon: '🔥' },
    { label: 'Quiz Selesai', value: userData?.quizCompleted || 0, icon: '📝' },
    { label: 'Akurasi', value: `${userData?.accuracy || 0}%`, icon: '🎯' },
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white mb-8">
        <div className="flex items-center gap-4">
          <div className="text-5xl">👨‍🎓</div>
          <div>
            <h1 className="text-2xl font-bold">{userData?.name}</h1>
            <p className="opacity-90">{userData?.email}</p>
            <p className="text-sm opacity-75 mt-1">Member sejak {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString('id-ID') : '-'}</p>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">📊 Statistik Belajar</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-xl shadow text-center">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-purple-600">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-3">🏅 Badges & Pencapaian</h2>
        <div className="flex gap-4 flex-wrap">
          {userData?.quizCompleted >= 1 && (
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-3xl">🎯</div>
              <div className="text-xs mt-1">First Quiz</div>
            </div>
          )}
          {userData?.streak >= 7 && (
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-3xl">🔥</div>
              <div className="text-xs mt-1">7 Day Streak</div>
            </div>
          )}
          {userData?.quizCompleted >= 50 && (
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-3xl">👑</div>
              <div className="text-xs mt-1">Quiz Champion</div>
            </div>
          )}
          {userData?.accuracy >= 90 && (
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-3xl">⚡</div>
              <div className="text-xs mt-1">Speed Demon</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}