"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { CheckSquare, Plus, LogOut, Moon, Sun, Trash2, Edit3 } from "lucide-react"
import { useTheme } from "next-themes"

interface User {
  id: string
  name: string
  email: string
}

interface Todo {
  id: string
  userId: string
  title: string
  description: string
  done: boolean
  createdAt: Date
}

interface TodoAppProps {
  user: User
  onSignOut: () => void
}

export function TodoApp({ user, onSignOut }: TodoAppProps) {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodoTitle, setNewTodoTitle] = useState("")
  const [newTodoDescription, setNewTodoDescription] = useState("")
  const [editingTodo, setEditingTodo] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    // Load todos from localStorage
    const storedTodos = localStorage.getItem(`todos-${user.id}`)
    if (storedTodos) {
      const parsedTodos = JSON.parse(storedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
      }))
      setTodos(parsedTodos)
    }
  }, [user.id])

  const saveTodos = (updatedTodos: Todo[]) => {
    localStorage.setItem(`todos-${user.id}`, JSON.stringify(updatedTodos))
    setTodos(updatedTodos)
  }

  const addTodo = () => {
    if (!newTodoTitle.trim()) return

    const newTodo: Todo = {
      id: Date.now().toString(),
      userId: user.id,
      title: newTodoTitle.trim(),
      description: newTodoDescription.trim(),
      done: false,
      createdAt: new Date(),
    }

    const updatedTodos = [newTodo, ...todos]
    saveTodos(updatedTodos)
    setNewTodoTitle("")
    setNewTodoDescription("")
  }

  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    saveTodos(updatedTodos)
  }

  const deleteTodo = (id: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id)
    saveTodos(updatedTodos)
  }

  const startEditing = (todo: Todo) => {
    setEditingTodo(todo.id)
    setEditTitle(todo.title)
    setEditDescription(todo.description)
  }

  const saveEdit = () => {
    if (!editTitle.trim() || !editingTodo) return

    const updatedTodos = todos.map((todo) =>
      todo.id === editingTodo ? { ...todo, title: editTitle.trim(), description: editDescription.trim() } : todo,
    )
    saveTodos(updatedTodos)
    setEditingTodo(null)
    setEditTitle("")
    setEditDescription("")
  }

  const cancelEdit = () => {
    setEditingTodo(null)
    setEditTitle("")
    setEditDescription("")
  }

  const completedCount = todos.filter((todo) => todo.done).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CheckSquare className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">TaskFlow</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Welcome back, {user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-gray-600 dark:text-gray-400"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              onClick={onSignOut}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Stats */}
        <div className="flex gap-4">
          <Badge variant="secondary" className="px-3 py-1">
            {totalCount} total tasks
          </Badge>
          <Badge
            variant="default"
            className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
          >
            {completedCount} completed
          </Badge>
        </div>

        {/* Add Todo Form */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900 dark:text-white">Add New Task</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Task title..."
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && addTodo()}
              className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
            />
            <Textarea
              placeholder="Task description (optional)..."
              value={newTodoDescription}
              onChange={(e) => setNewTodoDescription(e.target.value)}
              className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 min-h-[80px]"
            />
            <Button
              onClick={addTodo}
              disabled={!newTodoTitle.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </CardContent>
        </Card>

        {/* Todo List */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="py-12 text-center">
                <CheckSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No tasks yet. Add your first task above!</p>
              </CardContent>
            </Card>
          ) : (
            todos.map((todo) => (
              <Card
                key={todo.id}
                className={`bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-all ${
                  todo.done ? "opacity-75" : ""
                }`}
              >
                <CardContent className="p-4">
                  {editingTodo === todo.id ? (
                    <div className="space-y-3">
                      <Input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                      />
                      <Textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 min-h-[60px]"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={saveEdit} className="bg-green-600 hover:bg-green-700">
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={cancelEdit}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3">
                      <Checkbox checked={todo.done} onCheckedChange={() => toggleTodo(todo.id)} className="mt-1" />
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`font-medium text-gray-900 dark:text-white ${
                            todo.done ? "line-through text-gray-500 dark:text-gray-400" : ""
                          }`}
                        >
                          {todo.title}
                        </h3>
                        {todo.description && (
                          <p
                            className={`text-sm text-gray-600 dark:text-gray-400 mt-1 ${
                              todo.done ? "line-through" : ""
                            }`}
                          >
                            {todo.description}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                          {todo.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => startEditing(todo)}
                          className="h-8 w-8 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteTodo(todo.id)}
                          className="h-8 w-8 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
