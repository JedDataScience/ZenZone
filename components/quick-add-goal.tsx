"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import type { Goal } from "./goal-card"

interface QuickAddGoalProps {
  onAddGoal: (goal: Omit<Goal, "id">) => void
}

export function QuickAddGoal({ onAddGoal }: QuickAddGoalProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [title, setTitle] = useState("")
  const [why, setWhy] = useState("")
  const [dueDate, setDueDate] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      const newGoal: Omit<Goal, "id"> = {
        title: title.trim(),
        why: why.trim(),
        steps: [],
        dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Default to 1 week from now
        status: "todo",
        progress: 0,
      }
      onAddGoal(newGoal)
      setTitle("")
      setWhy("")
      setDueDate("")
      setIsExpanded(false)
    }
  }

  if (!isExpanded) {
    return (
      <Card className="border-dashed border-2 hover:border-primary/50 transition-colors cursor-pointer">
        <CardContent className="p-6">
          <Button
            variant="ghost"
            className="w-full h-auto p-0 justify-start text-muted-foreground hover:text-foreground"
            onClick={() => setIsExpanded(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add a new goal...
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-primary/50">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="quick-title" className="sr-only">
              Goal title
            </Label>
            <Input
              id="quick-title"
              placeholder="What do you want to achieve?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div>
            <Label htmlFor="quick-why" className="sr-only">
              Why is this important
            </Label>
            <Textarea
              id="quick-why"
              placeholder="Why is this important to you?"
              value={why}
              onChange={(e) => setWhy(e.target.value)}
              rows={2}
            />
          </div>

          <div>
            <Label htmlFor="quick-date" className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Due Date
            </Label>
            <Input
              id="quick-date"
              type="date"
              value={dueDate.split("T")[0] || ""}
              onChange={(e) => setDueDate(new Date(e.target.value).toISOString())}
              className="mt-1"
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={!title.trim()}>
              Add Goal
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setIsExpanded(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
