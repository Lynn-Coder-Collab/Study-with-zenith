'use client'
import { useState } from 'react'
import Link from 'next/link'

interface Message {
  id: number
  user: string
  text: string
  time: string
}

export default function StudyRoomPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: 'Budi', text: 'Halo semua! Siap belajar?', time: '10:30' },
    { id: 2, user: 'Siti', text: 'Siap! Lagi belajar React nih', time: '10:31' },
  ])
  const [input, setInput] = useState('')
  const [users] = useState(['Budi', 'Siti', 'Agus', 'Dewi'])
  const [userName, setUserName] = useState('')

  useState(() => {
    setUserName(localStorage.getItem('userName') || 'Anonymous')
  }, [])

  const sendMessage = () => {
    if (!input.trim()) return
    setMessages([
      ...messages,
      {
        id: Date.now(),
        user: userName,
        text: input,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      }
    ])
    setInput('')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6">
        <Link href="/dashboard" className="text-white/80 hover:text-white">← Kembali</Link>
        <h1 className="text-2xl font-bold text-white mt-2">👥 Study Room</h1>
        <p className="text-white/80">Belajar bareng teman-teman</p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row p-6 gap-6">
        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-xl shadow flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold">💬 Chat Room</h2>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto h-96">
            {messages.map((msg) => (
              <div key={msg.id} className={`mb-3 ${msg.user === userName ? 'text-right' : ''}`}>
                <div className={`inline-block max-w-[70%] p-3 rounded-lg ${
                  msg.user === userName ? 'bg-blue-600 text-white' : 'bg-gray-100'
                }`}>
                  <div className="text-xs opacity-75 mb-1">{msg.user}</div>
                  <div>{msg.text}</div>
                  <div className="text-xs opacity-50 mt-1">{msg.time}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Tulis pesan..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button onClick={sendMessage} className="px-4 py-2 bg-green-600 text-white rounded-lg">
              Kirim
            </button>
          </div>
        </div>

        {/* Sidebar - Active Users */}
        <div className="w-full md:w-64 bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold mb-3">🟢 Active Users ({users.length})</h2>
          <div className="space-y-2">
            {users.map((user) => (
              <div key={user} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>{user}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">🎯 Today's Goal</h3>
            <div className="bg-gray-100 rounded-lg p-3 text-sm">
              Belajar React Hooks - 60 menit
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}