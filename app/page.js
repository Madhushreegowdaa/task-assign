import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-gradient-to-r from-purple-100 to-pink-100 min-h-screen">

      <nav className="bg-black text-white p-4">
        <div className="max-w-6xl mx-auto flex gap-6">
          <Link href="/" className="font-semibold hover:text-yellow-400">Home</Link>
          <Link href="/add-task" className="hover:text-yellow-400">Add Task</Link>
          <Link href="/task-list" className="hover:text-yellow-400">Task List</Link>
          <Link href="/task-summary" className="hover:text-yellow-400">Task Summary</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-8 text-center">
        <h1 className="text-4xl font-bold mb-12 text-purple-800">
          Task Manager
        </h1>

        <div className="grid grid-row-1 md:grid-row-3 gap-6 max-w-2xl mx-auto">

          <Link
            href="/add-task"
            className="block bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-xl text-xl font-semibold shadow-lg"
          >
            Add Task
          </Link>

          <Link
            href="/task-list"
            className="block bg-indigo-500 hover:bg-indigo-600 text-white p-6 rounded-xl text-xl font-semibold shadow-lg"
          >
            Task List
          </Link>

          <Link
            href="/task-summary"
            className="block bg-pink-500 hover:bg-pink-600 text-white p-6 rounded-xl text-xl font-semibold shadow-lg"
          >
            Task Summary
          </Link>

        </div>
      </div>

    </div>
  )
}