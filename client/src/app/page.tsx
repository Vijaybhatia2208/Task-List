"use client"

import { useState, useEffect } from "react"
import { SignInForm } from "@/components/auth/signin-form"
import { SignUpForm } from "@/components/auth/signup-form"
import { TodoApp } from "@/components/todo/todo-app"

interface User {
  id: string
  name: string
  email: string
}

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null)
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin")

  useEffect(() => {
    // Check for stored user session
    // const storedUser = `{
    //   "id": "1",
    //   "name": "John Doe",
    //   "email": "damn@gamil.com"
    // }`
    const storedUser = localStorage.getItem("taskflow-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleSignIn = (email: string, password: string) => {
    // Mock authentication - in real app, this would call an API
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: email,
    }
    setUser(mockUser)
    localStorage.setItem("taskflow-user", JSON.stringify(mockUser))
  }

  
  const handleSignOut = () => {
    setUser(null)
    localStorage.removeItem("taskflow-user")
  }

  if (user) {
    return <TodoApp user={user} onSignOut={handleSignOut} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {authMode === "signin" ? (
          <SignInForm onSignIn={handleSignIn} onSwitchToSignUp={() => setAuthMode("signup")} />
        ) : (
          <SignUpForm onSwitchToSignIn={() => setAuthMode("signin")} />
        )}
      </div>
    </div>
  )
}
