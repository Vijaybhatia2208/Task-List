"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckSquare } from "lucide-react"
import axios from "axios"
import apiUrls from "@/lib/apiUrls"

interface SignInFormProps {
  onSignIn: (email: string, password: string) => void
  onSwitchToSignUp: () => void
}

export function SignInForm({ onSignIn, onSwitchToSignUp }: SignInFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await axios.post(apiUrls.SIGNIN, {
      email,
      password,
    })
    setIsLoading(false)
    onSignIn(email, password)
    setIsLoading(false)
  }

  return (
    <Card className="border-0 shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <CardHeader className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <CheckSquare className="h-8 w-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
        </div>
        <CardTitle className="text-xl text-gray-800 dark:text-gray-200">Welcome back</CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-400">
          Sign in to your account to continue
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-11 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="h-11 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col mt-4 space-y-4">
          <Button
            type="submit"
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
          <p className="text-sm text-center text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <button type="button" onClick={onSwitchToSignUp} className="text-blue-600 hover:text-blue-700 font-medium">
              Sign up
            </button>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
