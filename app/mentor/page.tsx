'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function MentorPage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: 'Halo! Aku AI Mentor Zenith. Ada yang bisa saya bantu tentang pelajaranmu?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return
    
    const userMessage = { role: 'user' as const, content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Simulasi AI response (nanti ganti panggil API real)
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: `Terima kasih atas pertanyaanmu tentang "${input}". Ini adalah pertanyaan yang bagus! Silakan cek materi di modul yang tersedia ya. 📚` 
      }])
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
        <Link href="/dashboard" className="text-white/80 hover:text-white">← Kembali</Link>
        <h1 className="text-2xl font-bold text-white mt-2">🤖 AI Mentor</h1>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto max-h-[calc(100vh-200px)]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-3 rounded-xl ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white shadow'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-gray-500">AI Mentor sedang mengetik...</div>}
      </div>
      
      <div className="p-4 bg-white border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Tanyakan sesuatu ke AI Mentor..."
            className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button onClick={sendMessage} className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
            Kirim
          </button>
        </div>
      </div>
    </div>
  )
}