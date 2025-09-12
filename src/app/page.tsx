'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function HelloWorldPage() {
  const [mounted, setMounted] = useState(false)
  const [clickCount, setClickCount] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleClick = () => {
    setClickCount(prev => prev + 1)
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <Card className="backdrop-blur-sm bg-white/10 border-white/20 shadow-2xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-white">👋</span>
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              Hello World!
            </CardTitle>
            <CardDescription className="text-slate-300 text-lg">
              Welcome to your beautiful Next.js application built with modern technologies
            </CardDescription>
          </CardHeader>
          
          <CardContent className="text-center space-y-6">
            <div className="space-y-2">
              <p className="text-slate-300">
                This page is built with:
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-slate-800/50 rounded-full text-sm text-slate-300 border border-slate-700">
                  Next.js 15
                </span>
                <span className="px-3 py-1 bg-slate-800/50 rounded-full text-sm text-slate-300 border border-slate-700">
                  React 19
                </span>
                <span className="px-3 py-1 bg-slate-800/50 rounded-full text-sm text-slate-300 border border-slate-700">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-slate-800/50 rounded-full text-sm text-slate-300 border border-slate-700">
                  shadcn/ui
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleClick}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Click me! ({clickCount})
              </Button>
              
              {clickCount > 0 && (
                <div className="animate-fade-in">
                  <p className="text-slate-300 text-sm">
                    {clickCount === 1 ? 'Great job! You clicked the button!' : 
                     clickCount < 5 ? `Nice! You've clicked ${clickCount} times!` :
                     clickCount < 10 ? `Wow! ${clickCount} clicks! You're on fire! 🔥` :
                     `Amazing! ${clickCount} clicks! You're unstoppable! ⭐`}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-slate-400 text-sm">
                Built with ❤️ using modern web technologies
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Powered by BLACKBOX AI
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}