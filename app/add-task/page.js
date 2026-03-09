'use client'
import { useState } from 'react'
import { useTaskStore } from '../../store/taskStore'
import Link from 'next/link'

export default function AddTask() {
  const [title, setTitle] = useState('')
  const addTask = useTaskStore(state => state.addTask)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      addTask({ title })
      setTitle('')
    }
  }

  return (
    <div className="bg-gradient-to-r from-purple-100 to-pink-100 min-h-screen">

      <nav className="bg-black text-white py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
          <h2 className="text-xl font-bold">Task Manager</h2>

          <div className="flex gap-6">
            <Link href="/" className="hover:text-yellow-400">Home</Link>
            <Link href="/add-task" className="hover:text-yellow-400">Add Task</Link>
            <Link href="/task-list" className="hover:text-yellow-400">Task List</Link>
            <Link href="/task-summary" className="hover:text-yellow-400">Task Summary</Link>
          </div>
        </div>
      </nav>

      <div className="flex items-center justify-center h-[80vh]">

        <div className="bg-white p-10 rounded-2xl shadow-xl w-[420px]">

          <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">
            Create New Task
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            <input
              type="text"
              placeholder="Type your task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-md font-semibold"
            >
              Add Task
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}