"use client"

import { useState } from "react"
import { Calendar, MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export interface Goal {
  id: string
  title: string
  why: string
  steps: string[]
  dueDate: string
  status: "todo" | "in-progress" | "completed"
  completedAt?: string
  progress: number
}

interface GoalCardProps {
  goal: Goal
  onToggleComplete: (id: string) => void
  onEdit: (goal: Goal) => void
  onDelete: (id: string) => void
  onClick: (goal: Goal) => void
}

export function GoalCard({ goal, onToggleComplete, onEdit, onDelete, onClick }: GoalCardProps) {
  const [isCompleting, setIsCompleting] = useState(false)

  const handleToggleComplete = async () => {
    setIsCompleting(true)
    // Add a small delay for animation
    setTimeout(() => {
      onToggleComplete(goal.id)
      setIsCompleting(false)
    }, 300)
  }

  const isCompleted = goal.status === "completed"
  const isOverdue = new Date(goal.dueDate) < new Date() && !isCompleted

  return (
    <Card
      className={cn(
        "group cursor-pointer transition-all duration-200 hover:shadow-md",
        isCompleted && "opacity-75 bg-muted/50",
        isOverdue && "border-destructive/50",
      )}
      onClick={() => onClick(goal)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="mt-0.5">
              <Checkbox
                checked={isCompleted}
                onCheckedChange={handleToggleComplete}
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "transition-all duration-300",
                  isCompleting && "animate-pulse",
                  isCompleted && "animate-bounce",
                )}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className={cn(
                  "font-medium text-sm leading-tight text-balance",
                  isCompleted && "line-through text-muted-foreground",
                )}
              >
                {goal.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{goal.why}</p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(goal)}>
                <Edit className="h-3 w-3 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(goal.id)} className="text-destructive">
                <Trash2 className="h-3 w-3 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Progress */}
          {goal.steps.length > 0 && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-muted-foreground">{Math.round(goal.progress)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Due Date */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(goal.dueDate).toLocaleDateString()}</span>
            </div>

            <Badge
              variant={
                isCompleted
                  ? "secondary"
                  : goal.status === "in-progress"
                    ? "default"
                    : isOverdue
                      ? "destructive"
                      : "outline"
              }
              className="text-xs"
            >
              {isCompleted ? "Completed" : isOverdue ? "Overdue" : goal.status}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
