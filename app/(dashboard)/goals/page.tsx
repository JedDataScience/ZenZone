"use client"

import { useState, useEffect } from "react"
import { Flame, Target } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { GoalCard, type Goal } from "@/components/goal-card"
import { GoalDetailModal } from "@/components/goal-detail-modal"
import { QuickAddGoal } from "@/components/quick-add-goal"
import { EmptyState } from "@/components/empty-state"
import { GoalCardSkeleton } from "@/components/loading-skeleton"
import { AnimatedCounter } from "@/components/animated-counter"
import { useGoalsStore } from "@/state/goals-store"
import { useToast } from "@/hooks/use-toast"

export default function GoalsPage() {
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()

  const { goals, isLoading, loadGoals, addGoal, updateGoal, deleteGoal, toggleGoalComplete } = useGoalsStore()

  // Load goals on mount
  useEffect(() => {
    loadGoals()
  }, [loadGoals])

  // Calculate streak (mock data)
  const currentStreak = 7

  const thisWeekGoals = goals.filter((goal) => {
    const goalDate = new Date(goal.dueDate)
    const now = new Date()
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    return goalDate <= weekFromNow && goal.status !== "completed"
  })

  const backlogGoals = goals.filter((goal) => {
    const goalDate = new Date(goal.dueDate)
    const now = new Date()
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    return goalDate > weekFromNow || goal.status === "completed"
  })

  const handleToggleComplete = async (id: string) => {
    await toggleGoalComplete(id)
    const goal = goals.find((g) => g.id === id)
    if (goal) {
      toast({
        description: goal.status === "completed" ? "Goal reopened" : "Goal completed! 🎉",
      })
    }
  }

  const handleEditGoal = (goal: Goal) => {
    setSelectedGoal(goal)
    setIsModalOpen(true)
  }

  const handleDeleteGoal = async (id: string) => {
    await deleteGoal(id)
    toast({
      description: "Goal deleted",
    })
  }

  const handleSaveGoal = async (updatedGoal: Goal) => {
    await updateGoal(updatedGoal.id, updatedGoal)
    toast({
      description: "Goal updated successfully",
    })
  }

  const handleAddGoal = async (newGoal: Omit<Goal, "id">) => {
    await addGoal(newGoal)
    toast({
      description: "New goal added!",
    })
  }

  const handleGoalClick = (goal: Goal) => {
    setSelectedGoal(goal)
    setIsModalOpen(true)
  }

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="h-8 w-48 bg-muted animate-pulse rounded mb-2" />
              <div className="h-4 w-64 bg-muted animate-pulse rounded" />
            </div>
            <div className="h-6 w-24 bg-muted animate-pulse rounded-full" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <GoalCardSkeleton key={i} />
              ))}
            </div>
            <div className="space-y-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <GoalCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-balance">Your Goals</h1>
            <p className="text-muted-foreground mt-1">Track your progress and build healthy habits</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-orange-500" />
              <AnimatedCounter value={currentStreak} /> day streak
            </Badge>
          </div>
        </motion.div>

        {/* Goals Board */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* This Week */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">This Week</h2>
              <Badge variant="outline">
                <AnimatedCounter value={thisWeekGoals.length} /> goals
              </Badge>
            </div>
            <div className="space-y-4">
              <QuickAddGoal onAddGoal={handleAddGoal} />
              <AnimatePresence>
                {thisWeekGoals.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GoalCard
                      goal={goal}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleEditGoal}
                      onDelete={handleDeleteGoal}
                      onClick={handleGoalClick}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              {thisWeekGoals.length === 0 && (
                <EmptyState
                  icon={Target}
                  title="No goals for this week"
                  description="Add a goal to get started on your mental health journey!"
                />
              )}
            </div>
          </motion.div>

          {/* Backlog */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Backlog</h2>
              <Badge variant="outline">
                <AnimatedCounter value={backlogGoals.length} /> goals
              </Badge>
            </div>
            <div className="space-y-4">
              <AnimatePresence>
                {backlogGoals.map((goal, index) => (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GoalCard
                      goal={goal}
                      onToggleComplete={handleToggleComplete}
                      onEdit={handleEditGoal}
                      onDelete={handleDeleteGoal}
                      onClick={handleGoalClick}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              {backlogGoals.length === 0 && (
                <EmptyState
                  icon={Target}
                  title="No backlog goals"
                  description="Completed goals and future goals will appear here."
                />
              )}
            </div>
          </motion.div>
        </div>

        {/* Goal Detail Modal */}
        <GoalDetailModal
          goal={selectedGoal}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setSelectedGoal(null)
          }}
          onSave={handleSaveGoal}
        />
      </div>
    </motion.div>
  )
}
