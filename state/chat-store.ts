"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Message, Session } from "@/lib/types"
import { api } from "@/services/api"

interface ChatState {
  currentSession: Session | null
  sessions: Session[]
  messages: Message[]
  isLoading: boolean
  error: string | null

  // Actions
  loadSessions: () => Promise<void>
  createSession: (title?: string) => Promise<void>
  setCurrentSession: (sessionId: string) => Promise<void>
  sendMessage: (content: string) => Promise<void>
  clearError: () => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      currentSession: null,
      sessions: [],
      messages: [],
      isLoading: false,
      error: null,

      loadSessions: async () => {
        try {
          set({ isLoading: true, error: null })
          const sessions = await api.getSessions()
          set({ sessions, isLoading: false })
        } catch (error) {
          set({ error: "Failed to load sessions", isLoading: false })
        }
      },

      createSession: async (title = "New Session") => {
        try {
          set({ isLoading: true, error: null })
          const newSession: Session = {
            id: Date.now().toString(),
            title,
            startedAt: new Date().toISOString(),
            safetyFlag: false,
            messages: [],
          }

          const { sessions } = get()
          set({
            sessions: [newSession, ...sessions],
            currentSession: newSession,
            messages: [],
            isLoading: false,
          })
        } catch (error) {
          set({ error: "Failed to create session", isLoading: false })
        }
      },

      setCurrentSession: async (sessionId: string) => {
        try {
          set({ isLoading: true, error: null })
          const session = await api.getSession(sessionId)
          if (session) {
            set({
              currentSession: session,
              messages: session.messages,
              isLoading: false,
            })
          } else {
            set({ error: "Session not found", isLoading: false })
          }
        } catch (error) {
          set({ error: "Failed to load session", isLoading: false })
        }
      },

      sendMessage: async (content: string) => {
        const { currentSession, messages } = get()
        if (!currentSession) return

        try {
          set({ isLoading: true, error: null })

          // Add user message immediately
          const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content,
            timestamp: new Date().toISOString(),
          }

          const newMessages = [...messages, userMessage]
          set({ messages: newMessages })

          // Get AI response
          const assistantMessage = await api.sendMessage(currentSession.id, content)
          set({
            messages: [...newMessages, assistantMessage],
            isLoading: false,
          })

          // Update session with new messages
          const updatedSession = {
            ...currentSession,
            messages: [...newMessages, assistantMessage],
          }

          const { sessions } = get()
          const updatedSessions = sessions.map((s) => (s.id === currentSession.id ? updatedSession : s))

          set({
            currentSession: updatedSession,
            sessions: updatedSessions,
          })
        } catch (error) {
          set({ error: "Failed to send message", isLoading: false })
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "chat-store",
      partialize: (state) => ({
        sessions: state.sessions,
        currentSession: state.currentSession,
        messages: state.messages,
      }),
    },
  ),
)
