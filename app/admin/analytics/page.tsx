'use client'
import { useState } from 'react'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('week')
  
  const stats = [
    { label: 'Total Users', value: '1,234', change: '+12%', icon: '👥' },
    { label: 'Active Today', value: '456', change: '+5%', icon: '🟢' },
    { label: 'Quiz Completed', value: '3,456', change: '+23%', icon: '📝' },
    { label: 'Avg. Streak', value: '4.2 hari', change: '+0.8', icon: '🔥' },
  ]

  const heatmapData = [
    { day: 'Sen', value: 65 },
    { day: 'Sel', value: 72 },
    { day: 'Rab', value: 58 },
    { day: 'Kam', value: 81 },
    { day: 'Jum', value: 77 },
    { day: 'Sab', value: 45 },
    { day: 'Min', value: 38 },
  ]

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">📊 Analytics</h1>
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700"
        >
          <option value="day">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-800 rounded-xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-green-400 text-sm mt-1">{stat.change}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">🔥 Aktivitas Harian (Heatmap)</h2>
        <div className="flex gap-2">
          {heatmapData.map((day) => (
            <div key={day.day} className="flex-1 text-center">
              <div 
                className="h-24 bg-blue-600 rounded-t-lg mb-2 transition-all"
                style={{ height: `${day.value}px`, opacity: day.value / 100 }}
              ></div>
              <div className="text-gray-400 text-sm">{day.day}</div>
              <div className="text-white text-xs">{day.value}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">📈 User Retention</h2>
        <div className="space-y-3">
          {[7, 14, 30].map((day) => (
            <div key={day}>
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Day {day}</span>
                <span>{Math.floor(85 - (day - 7) * 5)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${Math.max(20, 85 - (day - 7) * 5)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}