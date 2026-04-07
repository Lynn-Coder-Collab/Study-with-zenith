'use client'
import { useState } from 'react'
import Link from 'next/link'

interface SearchResult {
  id: number
  title: string
  type: 'module' | 'quiz' | 'note'
  excerpt: string
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    
    setLoading(true)
    // Simulasi search (nanti ganti pake API real)
    setTimeout(() => {
      setResults([
        { id: 1, title: 'JavaScript Dasar', type: 'module', excerpt: 'Belajar fundamental JavaScript...' },
        { id: 2, title: 'React Hooks', type: 'module', excerpt: 'useState, useEffect, useContext...' },
        { id: 3, title: 'Quiz JavaScript', type: 'quiz', excerpt: 'Uji pemahaman JavaScript...' },
      ])
      setLoading(false)
    }, 500)
  }

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'module': return 'bg-blue-600'
      case 'quiz': return 'bg-green-600'
      case 'note': return 'bg-purple-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link href="/dashboard" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Kembali ke Dashboard
      </Link>
      
      <h1 className="text-3xl font-bold mb-6">🔍 Semantic Search</h1>
      
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-3 mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Cari materi belajar..."
            className="flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Cari
          </button>
        </div>

        {loading && (
          <div className="text-center text-gray-500">Mencari...</div>
        )}

        {results.length > 0 && (
          <div className="space-y-4">
            {results.map((result) => (
              <div key={result.id} className="bg-white rounded-xl shadow p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded text-xs text-white ${getTypeColor(result.type)}`}>
                    {result.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-1">{result.title}</h3>
                <p className="text-gray-600">{result.excerpt}</p>
              </div>
            ))}
          </div>
        )}

        {query && results.length === 0 && !loading && (
          <div className="text-center text-gray-500">
            Tidak ada hasil untuk "{query}"
          </div>
        )}
      </div>
    </div>
  )
}