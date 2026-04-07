'use client'
import { useState } from 'react'

interface User {
  id: number
  name: string
  email: string
  xp: number
  streak: number
  role: 'user' | 'admin'
  status: 'active' | 'banned'
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'RikZDevv', email: 'Alkenzyhaikal@gmail.com', xp: 12500, streak: 30, role: 'Dev', status: 'active' },
    { id: 2, name: 'Siti Rahayu', email: 'siti@email.com', xp: 11200, streak: 28, role: 'user', status: 'active' },
    { id: 3, name: 'Admin User', email: 'admin@zenith.com', xp: 0, streak: 0, role: 'admin', status: 'active' },
  ])

  const toggleStatus = (id: number) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u
    ))
  }

  const toggleRole = (id: number) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, role: u.role === 'user' ? 'admin' : 'user' } : u
    ))
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-6">👥 User Management</h1>
      
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr className="text-left text-gray-300">
              <th className="p-4">Nama</th>
              <th className="p-4">Email</th>
              <th className="p-4">XP</th>
              <th className="p-4">Streak</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {users.map((user) => (
              <tr key={user.id} className="text-gray-300">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.xp.toLocaleString()}</td>
                <td className="p-4">🔥 {user.streak}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${user.role === 'admin' ? 'bg-purple-600' : 'bg-gray-600'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${user.status === 'active' ? 'bg-green-600' : 'bg-red-600'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleRole(user.id)}
                      className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                      {user.role === 'user' ? 'Make Admin' : 'Remove Admin'}
                    </button>
                    <button
                      onClick={() => toggleStatus(user.id)}
                      className={`text-sm ${user.status === 'active' ? 'text-red-400' : 'text-green-400'}`}
                    >
                      {user.status === 'active' ? 'Ban' : 'Unban'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}