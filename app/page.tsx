'use client'

import { useState, useEffect, useRef } from 'react'

type Todo = {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    }
    setTodos((prev) => [newTodo, ...prev])
    setInput('')
    inputRef.current?.focus()
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length

  return (
    <main className="min-h-screen bg-[#f8f7f4] flex flex-col items-center px-4 py-16">
      {/* Header */}
      <div className="w-full max-w-lg mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-1">
          Todo
        </h1>
        <p className="text-sm text-gray-400">
          {activeCount > 0 ? `${activeCount}件の未完了タスク` : 'すべて完了！'}
        </p>
      </div>

      {/* Input */}
      <div className="w-full max-w-lg mb-6">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.nativeEvent.isComposing && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
          />
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="bg-gray-900 text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            追加
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="w-full max-w-lg mb-4 flex gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition ${
              filter === f
                ? 'bg-gray-900 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {f === 'all' ? 'すべて' : f === 'active' ? '未完了' : '完了済み'}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <div className="w-full max-w-lg flex flex-col gap-2">
        {filteredTodos.length === 0 && (
          <div className="text-center py-16 text-gray-300 text-sm select-none">
            タスクがありません
          </div>
        )}
        {filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className={`group flex items-center gap-3 bg-white border rounded-xl px-4 py-3.5 shadow-sm transition-all ${
              todo.completed ? 'border-gray-100 opacity-60' : 'border-gray-200'
            }`}
          >
            {/* Checkbox */}
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                todo.completed
                  ? 'bg-gray-900 border-gray-900'
                  : 'border-gray-300 hover:border-gray-900'
              }`}
            >
              {todo.completed && (
                <svg
                  className="w-2.5 h-2.5 text-white"
                  fill="none"
                  viewBox="0 0 10 10"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M1.5 5l2.5 2.5 4.5-4.5"
                  />
                </svg>
              )}
            </button>

            {/* Text */}
            <span
              className={`flex-1 text-sm leading-relaxed transition-all ${
                todo.completed
                  ? 'line-through text-gray-400'
                  : 'text-gray-800'
              }`}
            >
              {todo.text}
            </span>

            {/* Delete */}
            <button
              onClick={() => deleteTodo(todo.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all p-1 rounded-lg"
              aria-label="削除"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      {todos.length > 0 && (
        <div className="w-full max-w-lg mt-6 flex justify-end">
          <button
            onClick={() => setTodos((prev) => prev.filter((t) => !t.completed))}
            className="text-xs text-gray-400 hover:text-red-400 transition"
          >
            完了済みをすべて削除
          </button>
        </div>
      )}
    </main>
  )
}
