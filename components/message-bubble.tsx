"use client"

import { useState } from "react"
import { Copy, Check, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AnimalAvatar } from "@/components/animal-avatar"
import { useToast } from "@/hooks/use-toast"

interface MessageBubbleProps {
  message: {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: string
  }
  selectedAnimal?: {
    id: string
    name: string
    type: string
    emoji: string
    color: string
  }
}

export function MessageBubble({ message, selectedAnimal }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      toast({
        description: "Message copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        description: "Failed to copy message",
        variant: "destructive",
      })
    }
  }

  const isUser = message.role === "user"

  return (
    <div className={cn("flex gap-3 group", isUser && "flex-row-reverse")}>
      {isUser ? (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      ) : (
        selectedAnimal && <AnimalAvatar animal={selectedAnimal} size="sm" animated={false} />
      )}

      <div className={cn("flex flex-col gap-1 max-w-[80%]", isUser && "items-end")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm",
            isUser ? "bg-primary text-primary-foreground" : "bg-card border border-border shadow-sm",
          )}
        >
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
        </div>

        <div className={cn("flex items-center gap-2 text-xs text-muted-foreground", isUser && "flex-row-reverse")}>
          <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleCopy}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
