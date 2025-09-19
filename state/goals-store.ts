"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Goal } from "@/lib/types"
import { api } from "@/services/api"

interface GoalsState {
  goals: Goal[]
  isLoading: boolean
  error: string | null

  // Actions
  loadGoals: () => Promise<void>
  addGoal: (goal: Omit<Goal, "id">) => Promise<void>
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>
  deleteGoal: (id: string) => Promise<void>
  toggleGoalComplete: (id: string) => Promise<void>
  clearError: () => void
}

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set, get) => ({
      goals: [],
      isLoading: false,
      error: null,

      loadGoals: async () => {
        try {
          set({ isLoading: true, error: null })
          const goals = await api.getGoals()
          set({ goals, isLoading: false })
        } catch (error) {
          set({ error: "Failed to load goals", isLoading: false })
        }
      },

      addGoal: async (goalData: Omit<Goal, "id">) => {
        try {
          set({ isLoading: true, error: null })
          const newGoal = await api.createGoal(goalData)
          const { goals } = get()
          set({
            goals: [newGoal, ...goals],
            isLoading: false,
          })
        } catch (error) {
          set({ error: "Failed to add goal", isLoading: false })
        }
      },

      updateGoal: async (id: string, updates: Partial<Goal>) => {
        try {
          set({ isLoading: true, error: null })
          const updatedGoal = await api.updateGoal(id, updates)
          const { goals } = get()
          set({
            goals: goals.map((goal) => (goal.id === id ? updatedGoal : goal)),
            isLoading: false,
          })
        } catch (error) {
          set({ error: "Failed to update goal", isLoading: false })
        }
      },

      deleteGoal: async (id: string) => {
        try {
          set({ isLoading: true, error: null })
          await api.deleteGoal(id)
          const { goals } = get()
          set({
            goals: goals.filter((goal) => goal.id !== id),
            isLoading: false,
          })
        } catch (error) {
          set({ error: "Failed to delete goal", isLoading: false })
        }
      },

      toggleGoalComplete: async (id: string) => {
        const { goals } = get()
        const goal = goals.find((g) => g.id === id)
        if (!goal) return

        const updates: Partial<Goal> = {
          status: goal.status === "completed" ? "todo" : "completed",
          progress: goal.status === "completed" ? 0 : 100,
          completedAt: goal.status === "completed" ? undefined : new Date().toISOString(),
        }

        await get().updateGoal(id, updates)
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "goals-store",
      partialize: (state) => ({
        goals: state.goals,
      }),
    },
  ),
)
