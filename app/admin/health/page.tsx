'use client'
import { useState, useEffect } from 'react'

export default function HealthPage() {
  const [services, setServices] = useState([
    { name: 'Database', status: 'healthy', latency: '45ms', uptime: '99.9%' },
    { name: 'AI API (Groq)', status: 'healthy', latency: '120ms', uptime: '98.5%' },
    { name: 'AI API (OpenRouter)', status: 'healthy', latency: '250ms', uptime: '97.2%' },
    { name: 'AI API (Featherless)', status: 'unknown', latency: '-', uptime: '-' },
    { name: 'Realtime Service', status: 'healthy', latency: '30ms', uptime: '99.5%' },
    { name: 'Storage', status: 'healthy', latency: '60ms', uptime: '99.8%' },
  ])

  const [systemStats, setSystemStats] = useState({
    cpu: '23%',
    memory: '456MB / 2GB',
    requests: '1,234 / min',
    errors: '12 (0.97%)'
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">💚 System Health</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-sm">CPU Usage</div>
          <div className="text-2xl font-bold text-white">{systemStats.cpu}</div>
          <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '23%' }}></div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-sm">Memory</div>
          <div className="text-2xl font-bold text-white">{systemStats.memory.split(' / ')[0]}</div>
          <div className="text-gray-500 text-sm">of {systemStats.memory.split(' / ')[1]}</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-sm">Requests</div>
          <div className="text-2xl font-bold text-white">{systemStats.requests.split(' / ')[0]}</div>
          <div className="text-gray-500 text-sm">per minute</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-sm">Error Rate</div>
          <div className="text-2xl font-bold text-yellow-500">{systemStats.errors.split(' ')[0]}</div>
          <div className="text-gray-500 text-sm">{systemStats.errors.split(' ')[1]}</div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr className="text-left text-gray-300">
              <th className="p-4">Service</th>
              <th className="p-4">Status</th>
              <th className="p-4">Latency</th>
              <th className="p-4">Uptime</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {services.map((service) => (
              <tr key={service.name} className="text-gray-300">
                <td className="p-4 font-medium">{service.name}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                    service.status === 'healthy' ? 'bg-green-600/20 text-green-400' :
                    service.status === 'degraded' ? 'bg-yellow-600/20 text-yellow-400' :
                    'bg-gray-600/20 text-gray-400'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      service.status === 'healthy' ? 'bg-green-400' :
                      service.status === 'degraded' ? 'bg-yellow-400' :
                      'bg-gray-400'
                    }`}></span>
                    {service.status}
                  </span>
                </td>
                <td className="p-4">{service.latency}</td>
                <td className="p-4">{service.uptime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-3">📋 Recent Incidents</h2>
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-gray-400">All systems operational</span>
            <span className="text-gray-600 text-xs">2 minutes ago</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
            <span className="text-gray-400">Featherless API: No API key configured</span>
            <span className="text-gray-600 text-xs">since deployment</span>
          </div>
        </div>
      </div>
    </div>
  )
}