'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const admin = localStorage.getItem('isAdmin')
    if (admin !== 'true') {
      router.push('/')
    } else {
      setIsAdmin(true)
    }
  }, [router])

  const adminMenus = [
    { title: '📝 Content Manager', href: '/admin/content', desc: 'CRUD Module & Quiz' },
    { title: '🤖 AI Config', href: '/admin/ai', desc: 'API Key Manager + AI Settings' },
    { title: '📊 Analytics', href: '/admin/analytics', desc: 'Heatmap & User Analytics' },
    { title: '👥 Users', href: '/admin/users', desc: 'User Management' },
    { title: '📢 Broadcast', href: '/admin/broadcast', desc: 'Kirim notifikasi ke user' },
    { title: '🧪 A/B Test', href: '/admin/abtest', desc: 'Experiment features' },
    { title: '💚 Health', href: '/admin/health', desc: 'System Status' },
    { title: '🔄 Migration', href: '/admin/migration', desc: 'Data Migration' },
  ]

  if (!isAdmin) return null

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gradient-to-r from-red-600 to-purple-600 p-6">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-white/80 mt-2">Kelola platform Study with Zenith</p>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {adminMenus.map((menu) => (
            <Link key={menu.href} href={menu.href}>
              <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-all cursor-pointer border border-gray-700">
                <div className="text-3xl mb-3">{menu.title.split(' ')[0]}</div>
                <h3 className="font-semibold text-white text-lg">{menu.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{menu.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}