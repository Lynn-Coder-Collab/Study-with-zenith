'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { updateUserXP } from '@/services/userService'

export default function FocusModePage() {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const [mode, setMode] = useState<'focus' | 'break'>('focus')
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
      if (mode === 'focus') {
        // Selesai 1 sesi fokus, tambah XP
        const newSessions = sessions + 1
        setSessions(newSessions)
        
        // Tambah XP ke Firebase (10 XP per sesi fokus)
        const userId = localStorage.getItem('userId')
        if (userId) {
          updateUserXP(userId, 10)
        }
        
        setMode('break')
        setTimeLeft(5 * 60)
      } else {
        setMode('focus')
        setTimeLeft(25 * 60)
      }
    }
    return () => clearInterval(interval)
  }, [isActive, timeLeft, mode, sessions])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const resetTimer = () => {
    setIsActive(false)
    setMode('focus')
    setTimeLeft(25 * 60)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <div className="text-center">
        <Link href="/dashboard" className="absolute top-4 left-4 text-white/70 hover:text-white">
          ← Kembali
        </Link>
        
        <div className="text-white/50 mb-2">
          {mode === 'focus' ? '🎯 Fokus Mode' : '☕ Break Time'}
        </div>
        
        <div className="text-8xl font-bold text-white mb-4 font-mono">
          {formatTime(timeLeft)}
        </div>
        
        <div className="text-white/30 text-sm mb-8">
          Sesi fokus hari ini: {sessions}
        </div>
        
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-8 py-3 bg-white text-purple-900 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            {isActive ? 'Pause ⏸️' : 'Mulai ▶️'}
          </button>
          
          <button
            onClick={resetTimer}
            className="px-8 py-3 bg-purple-800 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Reset 🔄
          </button>
        </div>
        
        <div className="mt-8 text-white/40 text-sm">
          {mode === 'focus' ? '25 menit fokus = +10 XP' : 'Waktunya istirahat! 5 menit'}
        </div>
      </div>
    </div>
  )
}