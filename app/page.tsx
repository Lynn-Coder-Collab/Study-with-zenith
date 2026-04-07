'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function GatePage() {
  const [name, setName] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const router = useRouter()

  const handleEnter = () => {
    if (!name.trim()) return
    localStorage.setItem('userName', name)
    localStorage.setItem('isAdmin', String(isAdmin))
    router.push(isAdmin ? '/admin' : '/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Study with Zenith
          </h1>
          <p className="text-gray-500 mt-2">Platform Belajar AI-powered</p>
        </div>
        
        <input
          type="text"
          placeholder="Masukkan namamu..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleEnter()}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        
        <label className="flex items-center gap-2 mb-6 cursor-pointer">
          <input 
            type="checkbox" 
            checked={isAdmin} 
            onChange={(e) => setIsAdmin(e.target.checked)}
            className="w-4 h-4 text-blue-600"
          />
          <span className="text-sm text-gray-600">Login sebagai Admin</span>
        </label>
        
        <button 
          onClick={handleEnter} 
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all"
        >
          Mulai Belajar 🚀
        </button>
      </div>
    </div>
  )
}