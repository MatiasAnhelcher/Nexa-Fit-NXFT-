"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "ai/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Send, Camera, Mic, Sparkles } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface CoachChatProps {
  userId: string
  userName?: string
}

const quickResponses = [
  "¿Cómo puedo mejorar mi desayuno?",
  "Me cuesta mantener la motivación",
  "¿Qué snacks saludables recomiendas?",
  "Tengo antojo de algo dulce",
  "¿Cómo preparo comidas para la semana?",
  "Me salté una comida, ¿qué hago?",
]

export function CoachChat({ userId, userName }: CoachChatProps) {
  const [proactiveSuggestion, setProactiveSuggestion] = useState<string>("")
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
    body: { userId },
    initialMessages: [
      {
        id: "welcome",
        role: "assistant",
        content: `¡Hola ${userName || "usuario"}! 👋 Soy tu NutriCoach personal. Estoy aquí para ayudarte a alcanzar tus objetivos nutricionales. ¿En qué puedo ayudarte hoy?`,
      },
    ],
  })

  // Get proactive suggestion on component mount
  useEffect(() => {
    const getProactiveSuggestion = async () => {
      try {
        const response = await fetch("/api/coach/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        })
        const data = await response.json()
        setProactiveSuggestion(data.suggestion)
      } catch (error) {
        console.error("Error getting proactive suggestion:", error)
      }
    }

    getProactiveSuggestion()
  }, [userId])

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleQuickResponse = (response: string) => {
    handleSubmit(new Event("submit") as any, { data: { message: response } })
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          NutriCoach AI
          <Badge variant="secondary" className="ml-auto">
            Premium
          </Badge>
        </CardTitle>

        {/* Proactive Suggestion */}
        {proactiveSuggestion && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-3 rounded-lg border border-purple-200 dark:border-purple-800">
            <p className="text-sm text-purple-700 dark:text-purple-300 font-medium mb-2">
              💡 Sugerencia personalizada:
            </p>
            <p className="text-sm text-purple-600 dark:text-purple-400">{proactiveSuggestion}</p>
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 p-4">
        {/* Messages */}
        <ScrollArea className="flex-1" ref={scrollRef}>
          <div className="space-y-4 pr-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/coach-avatar.png" />
                    <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                      NC
                    </AvatarFallback>
                  </Avatar>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-purple-600 text-white ml-auto"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.role === "user" && (
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/user-avatar.jpg" />
                    <AvatarFallback className="bg-blue-500 text-white text-xs">
                      {userName?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                    NC
                  </AvatarFallback>
                </Avatar>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Quick Responses */}
        <div className="space-y-2">
          <p className="text-xs text-gray-500 font-medium">Respuestas rápidas:</p>
          <div className="flex flex-wrap gap-2">
            {quickResponses.slice(0, 3).map((response, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs h-7 bg-transparent"
                onClick={() => handleQuickResponse(response)}
                disabled={isLoading}
              >
                {response}
              </Button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Escribe tu pregunta..."
              disabled={isLoading}
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <Button type="button" size="sm" variant="ghost" className="h-6 w-6 p-0" disabled={isLoading}>
                <Camera className="w-3 h-3" />
              </Button>
              <Button type="button" size="sm" variant="ghost" className="h-6 w-6 p-0" disabled={isLoading}>
                <Mic className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <Button type="submit" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
