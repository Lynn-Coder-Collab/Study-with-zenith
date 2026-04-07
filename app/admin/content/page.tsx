'use client'
import { useState } from 'react'

interface Module {
  id: number
  title: string
  description: string
  lessons: number
  quizzes: number
}

export default function ContentManagerPage() {
  const [modules, setModules] = useState<Module[]>([
    { id: 1, title: 'JavaScript Dasar', description: 'Belajar fundamental JS', lessons: 10, quizzes: 3 },
    { id: 2, title: 'React JS', description: 'Library UI modern', lessons: 15, quizzes: 5 },
    { id: 3, title: 'Next.js', description: 'React framework', lessons: 12, quizzes: 4 },
  ])
  const [showModal, setShowModal] = useState(false)
  const [newModule, setNewModule] = useState({ title: '', description: '', lessons: 0, quizzes: 0 })

  const addModule = () => {
    if (newModule.title) {
      setModules([...modules, { ...newModule, id: Date.now() }])
      setNewModule({ title: '', description: '', lessons: 0, quizzes: 0 })
      setShowModal(false)
    }
  }

  const deleteModule = (id: number) => {
    setModules(modules.filter(m => m.id !== id))
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">📝 Content Manager</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Tambah Modul
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {modules.map((module) => (
          <div key={module.id} className="bg-gray-800 rounded-xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-white">{module.title}</h3>
                <p className="text-gray-400 mt-1">{module.description}</p>
                <div className="flex gap-4 mt-3">
                  <span className="text-sm text-gray-500">📚 {module.lessons} lessons</span>
                  <span className="text-sm text-gray-500">📝 {module.quizzes} quizzes</span>
                </div>
              </div>
              <button
                onClick={() => deleteModule(module.id)}
                className="text-red-500 hover:text-red-700"
              >
                🗑️ Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-white mb-4">Tambah Modul Baru</h2>
            <input
              type="text"
              placeholder="Judul Modul"
              value={newModule.title}
              onChange={(e) => setNewModule({ ...newModule, title: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg mb-3"
            />
            <textarea
              placeholder="Deskripsi"
              value={newModule.description}
              onChange={(e) => setNewModule({ ...newModule, description: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg mb-3 h-24"
            />
            <input
              type="number"
              placeholder="Jumlah Lessons"
              value={newModule.lessons}
              onChange={(e) => setNewModule({ ...newModule, lessons: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg mb-3"
            />
            <input
              type="number"
              placeholder="Jumlah Quizzes"
              value={newModule.quizzes}
              onChange={(e) => setNewModule({ ...newModule, quizzes: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg mb-4"
            />
            <div className="flex gap-3">
              <button onClick={addModule} className="flex-1 bg-green-600 text-white py-2 rounded-lg">
                Simpan
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-600 text-white py-2 rounded-lg">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}