'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [userName, setUserName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userId = localStorage.getItem('userId')
    const name = localStorage.getItem('userName')
    
    if (!userId) {
      router.push('/')
    } else {
      setUserName(name || 'Student')
    }
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    )
  }

  const navItems = [
    { href: '/dashboard', label: '🏠 Home', icon: '🏠' },
    { href: '/dashboard/focus', label: '🎯 Focus', icon: '🎯' },
    { href: '/dashboard/leaderboard', label: '🏆 Leaderboard', icon: '🏆' },
    { href: '/dashboard/notes', label: '📝 Notes', icon: '📝' },
    { href: '/dashboard/profile', label: '👤 Profile', icon: '👤' },
    { href: '/quiz', label: '📚 Quiz', icon: '📚' },
    { href: '/mentor', label: '🤖 Mentor', icon: '🤖' },
    { href: '/search', label: '🔍 Search', icon: '🔍' },
    { href: '/room', label: '👥 Room', icon: '👥' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Desktop */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow bg-gradient-to-b from-purple-800 to-indigo-900 pt-5">
          <div className="flex items-center justify-center h-16 px-4">
            <h1 className="text-xl font-bold text-white">📚 Zenith</h1>
          </div>
          <div className="mt-5 flex-1 flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    pathname === item.href
                      ? 'bg-purple-900 text-white'
                      : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex-shrink-0 flex border-t border-purple-700 p-4">
            <div className="flex-shrink-0 w-full group block">
              <div className="flex items-center">
                <div className="ml-3">
                  <p className="text-sm font-medium text-white">{userName}</p>
                  <button
                    onClick={() => {
                      localStorage.removeItem('userId')
                      localStorage.removeItem('userName')
                      localStorage.removeItem('isAdmin')
                      router.push('/')
                    }}
                    className="text-xs text-purple-300 hover:text-white mt-1"
                  >
                    Logout →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:pl-64">
        <div className="sticky top-0 z-10 bg-white shadow-sm md:hidden">
          <div className="flex justify-between items-center p-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Study with Zenith
            </h1>
            <button
              onClick={() => {
                localStorage.removeItem('userId')
                localStorage.removeItem('userName')
                localStorage.removeItem('isAdmin')
                router.push('/')
              }}
              className="text-red-500 text-sm"
            >
              Logout
            </button>
          </div>
        </div>
        
        {/* Mobile bottom nav */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden z-10">
          <div className="flex justify-around p-2">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`p-2 rounded-lg ${
                  pathname === item.href ? 'bg-purple-100 text-purple-600' : 'text-gray-500'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
              </Link>
            ))}
          </div>
        </div>
        
        <main className="pb-20 md:pb-0">
          {children}
        </main>
      </div>
    </div>
  )
}