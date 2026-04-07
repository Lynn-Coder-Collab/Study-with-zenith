'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const admin = localStorage.getItem('isAdmin')
    if (admin !== 'true') {
      router.push('/')
    } else {
      setIsAdmin(true)
    }
  }, [router])

  const adminNavItems = [
    { href: '/admin', label: '📊 Dashboard', icon: '📊' },
    { href: '/admin/content', label: '📝 Content', icon: '📝' },
    { href: '/admin/ai', label: '🤖 AI Config', icon: '🤖' },
    { href: '/admin/analytics', label: '📈 Analytics', icon: '📈' },
    { href: '/admin/users', label: '👥 Users', icon: '👥' },
    { href: '/admin/broadcast', label: '📢 Broadcast', icon: '📢' },
    { href: '/admin/abtest', label: '🧪 A/B Test', icon: '🧪' },
    { href: '/admin/health', label: '💚 Health', icon: '💚' },
    { href: '/admin/migration', label: '🔄 Migration', icon: '🔄' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('userName')
    localStorage.removeItem('isAdmin')
    router.push('/')
  }

  if (!isAdmin) return null

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow bg-gray-800 pt-5">
          <div className="flex items-center justify-center h-16 px-4">
            <h1 className="text-xl font-bold text-white">🔧 Admin Panel</h1>
          </div>
          <div className="mt-5 flex-1 flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {adminNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    pathname === item.href
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex-shrink-0 flex border-t border-gray-700 p-4">
            <button
              onClick={handleLogout}
              className="w-full text-left text-sm text-gray-400 hover:text-white"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:pl-64">
        <div className="sticky top-0 z-10 bg-gray-800 shadow-sm">
          <div className="flex justify-between items-center p-4">
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <button
              onClick={handleLogout}
              className="text-red-400 text-sm"
            >
              Logout
            </button>
          </div>
        </div>
        
        {/* Mobile bottom nav */}
        <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 md:hidden z-10">
          <div className="flex justify-around p-2">
            {adminNavItems.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`p-2 rounded-lg ${
                  pathname === item.href ? 'bg-gray-700 text-white' : 'text-gray-400'
                }`}
              >
                <span className="text-xl">{item.icon.split(' ')[0]}</span>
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