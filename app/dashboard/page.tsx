'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getUser } from '@/services/userService'

export default function DashboardPage() {
  const [userName, setUserName] = useState('')
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userId = localStorage.getItem('userId')
    const name = localStorage.getItem('userName')
    
    if (!userId) {
      router.push('/')
      return
    }
    
    setUserName(name || 'Student')
    
    const loadUserData = async () => {
      const data = await getUser(userId)
      setUserData(data)
      setLoading(false)
    }
    loadUserData()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <div className="text-gray-500">Loading data...</div>
        </div>
      </div>
    )
  }

  const stats = [
    { label: 'Streak', value: userData?.streak || 0, icon: '🔥', unit: 'hari' },
    { label: 'Total XP', value: userData?.xp || 0, icon: '⚡', unit: '' },
    { label: 'Quiz Selesai', value: userData?.quizCompleted || 0, icon: '📝', unit: '' },
    { label: 'Akurasi', value: userData?.accuracy || 0, icon: '🎯', unit: '%' },
  ]

  const menuItems = [
    { href: '/dashboard/focus', icon: '🎯', title: 'Focus Mode', desc: 'Belajar tanpa gangguan' },
    { href: '/dashboard/leaderboard', icon: '🏆', title: 'Leaderboard', desc: 'Lihat peringkatmu' },
    { href: '/dashboard/notes', icon: '📝', title: 'Notes', desc: 'Catatan belajarmu' },
    { href: '/dashboard/profile', icon: '👤', title: 'Profile', desc: 'Lihat statistikmu' },
    { href: '/quiz', icon: '📚', title: 'Quiz', desc: 'Uji pemahamanmu' },
    { href: '/mentor', icon: '🤖', title: 'AI Mentor', desc: 'Chat dengan AI' },
    { href: '/search', icon: '🔍', title: 'Search', desc: 'Cari materi' },
    { href: '/room', icon: '👥', title: 'Study Room', desc: 'Belajar bareng' },
  ]

  return (
    <div>
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
        <h1 className="text-3xl font-bold">Halo, {userName}! 👋</h1>
        <p className="mt-2 opacity-90">Siap belajar hari ini?</p>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-4 rounded-xl shadow border">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-xl font-bold">{stat.value} {stat.unit}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <h2 className="text-xl font-bold mb-4">Menu Belajar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition-all cursor-pointer border border-gray-100">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}