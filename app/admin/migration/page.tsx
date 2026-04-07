'use client'
import { useState } from 'react'

export default function MigrationPage() {
  const [migrations, setMigrations] = useState([
    { id: 1, name: 'Add XP System', status: 'completed', date: '2024-01-10' },
    { id: 2, name: 'Add Streak Feature', status: 'completed', date: '2024-01-12' },
    { id: 3, name: 'AI Mentor Integration', status: 'pending', date: null },
    { id: 4, name: 'Leaderboard v2', status: 'pending', date: null },
  ])

  const [running, setRunning] = useState(false)

  const runMigration = (id: number) => {
    setRunning(true)
    setTimeout(() => {
      setMigrations(migrations.map(m => 
        m.id === id ? { ...m, status: 'completed', date: new Date().toISOString().split('T')[0] } : m
      ))
      setRunning(false)
    }, 2000)
  }

  const runAllMigrations = () => {
    setRunning(true)
    setTimeout(() => {
      setMigrations(migrations.map(m => 
        m.status === 'pending' ? { ...m, status: 'completed', date: new Date().toISOString().split('T')[0] } : m
      ))
      setRunning(false)
    }, 5000)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">🔄 Database Migration</h1>
        <button
          onClick={runAllMigrations}
          disabled={running}
          className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 disabled:opacity-50"
        >
          {running ? 'Running...' : 'Run All Migrations'}
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <div className="divide-y divide-gray-700">
          {migrations.map((migration) => (
            <div key={migration.id} className="p-4 flex items-center justify-between">
              <div>
                <div className="text-white font-medium">{migration.name}</div>
                {migration.date && (
                  <div className="text-gray-500 text-sm">Migrated: {migration.date}</div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded text-xs ${
                  migration.status === 'completed' ? 'bg-green-600 text-white' : 'bg-yellow-600 text-white'
                }`}>
                  {migration.status}
                </span>
                {migration.status === 'pending' && (
                  <button
                    onClick={() => runMigration(migration.id)}
                    disabled={running}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                  >
                    Run
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 bg-gray-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">⚠️ Warning</h3>
        <p className="text-gray-400 text-sm">
          Running migrations will update your database schema. Make sure to backup your data before proceeding.
        </p>
      </div>
    </div>
  )
}