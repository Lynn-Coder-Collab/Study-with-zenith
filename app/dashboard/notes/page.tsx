'use client'
import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase/config'
import { collection, query, where, orderBy, addDoc, deleteDoc, doc, getDocs } from 'firebase/firestore'

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [showModal, setShowModal] = useState(false)
  const [currentNote, setCurrentNote] = useState({ title: '', content: '' })
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    const uid = localStorage.getItem('userId')
    setUserId(uid)
    if (uid) {
      loadNotes(uid)
    }
  }, [])

  const loadNotes = async (uid: string) => {
    const q = query(collection(db, 'notes'), where('userId', '==', uid), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Note))
    setNotes(data)
    setLoading(false)
  }

  const saveNote = async () => {
    if (!currentNote.title || !currentNote.content || !userId) return
    
    const newNote = {
      userId,
      title: currentNote.title,
      content: currentNote.content,
      createdAt: new Date().toISOString()
    }
    
    const docRef = await addDoc(collection(db, 'notes'), newNote)
    setNotes([{ id: docRef.id, ...newNote }, ...notes])
    setCurrentNote({ title: '', content: '' })
    setShowModal(false)
  }

  const deleteNote = async (id: string) => {
    await deleteDoc(doc(db, 'notes', id))
    setNotes(notes.filter(n => n.id !== id))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading notes...</div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📝 Catatan Belajar</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Tambah Catatan
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-500">
          <div className="text-4xl mb-2">📝</div>
          <p>Belum ada catatan. Buat catatan pertama kamu!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div key={note.id} className="bg-white rounded-xl shadow p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{note.title}</h3>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  🗑️
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-2 line-clamp-3">{note.content}</p>
              <p className="text-gray-400 text-xs">
                {new Date(note.createdAt).toLocaleDateString('id-ID')}
              </p>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Catatan Baru</h2>
            <input
              type="text"
              placeholder="Judul"
              value={currentNote.title}
              onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Isi catatan..."
              value={currentNote.content}
              onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-4 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-3">
              <button onClick={saveNote} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Simpan
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-300 py-2 rounded-lg hover:bg-gray-400">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}