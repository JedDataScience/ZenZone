"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageBubble } from "@/components/message-bubble"
import { ChatComposer } from "@/components/chat-composer"
import { EmptyState } from "@/components/empty-state"
import { MessageSkeleton } from "@/components/loading-skeleton"
import { AnimalSelector } from "@/components/animal-selector"
import { AnimalAvatar } from "@/components/animal-avatar"
import { useChatStore } from "@/state/chat-store"
import { useToast } from "@/hooks/use-toast"
import { Heart } from "lucide-react"

const defaultAnimal = {
  id: "luna-owl",
  name: "Luna",
  type: "Wise Owl",
  emoji: "🦉",
  color: "from-blue-200 to-purple-200",
}

export default function ChatPage() {
  const [selectedAnimal, setSelectedAnimal] = useState(defaultAnimal)
  const [showAnimalSelector, setShowAnimalSelector] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const { messages, isLoading, sendMessage, createSession, currentSession } = useChatStore()

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!currentSession) {
      await createSession("New Chat Session")
    }
    await sendMessage(content)
  }

  const handleStartNewSession = async () => {
    await createSession("New Chat Session")
  }

  const handleSelectAnimal = (animal: any) => {
    setSelectedAnimal(animal)
    setShowAnimalSelector(false)
    toast({
      description: `${animal.name} is now your companion! 🎉`,
    })
  }

  if (showAnimalSelector) {
    return (
      <div className="h-full overflow-auto">
        <AnimalSelector onSelectAnimal={handleSelectAnimal} selectedAnimal={selectedAnimal} />
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col relative">
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <motion.div
          className="flex flex-col items-center mb-6 sm:mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <AnimalAvatar animal={selectedAnimal} size="xl" className="mb-3 sm:mb-4" />
          <motion.h1
            className="text-2xl sm:text-3xl font-bold text-foreground mb-2 text-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {selectedAnimal.name}
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg text-muted-foreground text-center max-w-md px-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Your {selectedAnimal.type} companion is here to listen and support you on your healing journey.
          </motion.p>
        </motion.div>

        <AnimatePresence>
          {messages.length > 0 && (
            <motion.div
              className="w-full max-w-4xl flex-1 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ScrollArea ref={scrollAreaRef} className="h-full">
                <div className="space-y-6 p-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <MessageBubble message={message} selectedAnimal={selectedAnimal} />
                    </motion.div>
                  ))}
                  {isLoading && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                      <MessageSkeleton selectedAnimal={selectedAnimal} />
                    </motion.div>
                  )}
                </div>
              </ScrollArea>
            </motion.div>
          )}
        </AnimatePresence>

        {messages.length === 0 && !isLoading && (
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <EmptyState
              icon={Heart}
              title="Ready to begin your healing journey?"
              description="Share what's on your mind, and let's start this conversation together."
              action={{
                label: "Start Conversation",
                onClick: handleStartNewSession,
              }}
            />
          </motion.div>
        )}

        <motion.div
          className="w-full max-w-2xl px-4"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <ChatComposer
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            placeholder={`Share your thoughts with ${selectedAnimal.name}...`}
          />
        </motion.div>
      </div>
    </div>
  )
}
