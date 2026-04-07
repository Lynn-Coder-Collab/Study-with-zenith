'use client'
import { useState } from 'react'

export default function BroadcastPage() {
  const [broadcast, setBroadcast] = useState({
    title: '',
    message: '',
    target: 'all' as 'all' | 'active' | 'new'
  })
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    if (broadcast.title && broadcast.message) {
      setSent(true)
      setTimeout(() => setSent(false), 3000)
      setBroadcast({ title: '', message: '', target: 'all' })
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">📢 Broadcast Notification</h1>
      
      <div className="bg-gray-800 rounded-xl p-6">
        <div className="mb-4">
          <label className="block text-gray-300 mb-2">Target Audience</label>
          <select
            value={broadcast.target}
            onChange={(e) => setBroadcast({ ...broadcast, target: e.target.value as any })}
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
          >
            <option value="all">All Users</option>
            <option value="active">Active Users (last 7 days)</option>
            <option value="new">New Users (last 24 hours)</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-300 mb-2">Title</label>
          <input
            type="text"
            value={broadcast.title}
            onChange={(e) => setBroadcast({ ...broadcast, title: e.target.value })}
            placeholder="Pengumuman Penting..."
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-300 mb-2">Message</label>
          <textarea
            value={broadcast.message}
            onChange={(e) => setBroadcast({ ...broadcast, message: e.target.value })}
            placeholder="Isi pesan broadcast..."
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg h-32"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSend}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Kirim Broadcast
          </button>
        </div>

        {sent && (
          <div className="mt-4 p-3 bg-green-600 text-white rounded-lg text-center">
            ✅ Broadcast berhasil dikirim!
          </div>
        )}

        <div className="mt-6 p-4 bg-gray-700 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-300 mb-2">Preview</h3>
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="font-bold text-white">{broadcast.title || 'Judul Broadcast'}</div>
            <div className="text-gray-400 text-sm mt-1">{broadcast.message || 'Pesan broadcast akan muncul di sini...'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}