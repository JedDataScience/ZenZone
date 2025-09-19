"use client"

import { useState, useEffect } from "react"
import { X, Plus, Check, Target } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Goal } from "./goal-card"

interface GoalDetailModalProps {
  goal: Goal | null
  isOpen: boolean
  onClose: () => void
  onSave: (goal: Goal) => void
}

export function GoalDetailModal({ goal, isOpen, onClose, onSave }: GoalDetailModalProps) {
  const [editedGoal, setEditedGoal] = useState<Goal | null>(null)
  const [newStep, setNewStep] = useState("")
  const [reflection, setReflection] = useState("")

  useEffect(() => {
    if (goal) {
      setEditedGoal({ ...goal })
    }
  }, [goal])

  if (!goal || !editedGoal) return null

  const handleSave = () => {
    onSave(editedGoal)
    onClose()
  }

  const handleAddStep = () => {
    if (newStep.trim()) {
      setEditedGoal({
        ...editedGoal,
        steps: [...editedGoal.steps, newStep.trim()],
      })
      setNewStep("")
    }
  }

  const handleRemoveStep = (index: number) => {
    setEditedGoal({
      ...editedGoal,
      steps: editedGoal.steps.filter((_, i) => i !== index),
    })
  }

  const completedSteps =
    editedGoal.steps.length > 0 ? Math.round((editedGoal.progress / 100) * editedGoal.steps.length) : 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Goal Details
          </DialogTitle>
          <DialogDescription>Review your progress and add reflections</DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-6">
            {/* Goal Info */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={editedGoal.title}
                  onChange={(e) => setEditedGoal({ ...editedGoal, title: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="why">Why is this important?</Label>
                <Textarea
                  id="why"
                  value={editedGoal.why}
                  onChange={(e) => setEditedGoal({ ...editedGoal, why: e.target.value })}
                  className="mt-1"
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={editedGoal.dueDate.split("T")[0]}
                  onChange={(e) => setEditedGoal({ ...editedGoal, dueDate: new Date(e.target.value).toISOString() })}
                  className="mt-1"
                />
              </div>
            </div>

            <Separator />

            {/* Steps */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Action Steps</Label>
                <Badge variant="outline">
                  {completedSteps} of {editedGoal.steps.length} completed
                </Badge>
              </div>

              <div className="space-y-2 mb-3">
                {editedGoal.steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 rounded-lg border">
                    <Checkbox
                      checked={index < completedSteps}
                      onCheckedChange={(checked) => {
                        const newProgress = checked
                          ? Math.min(100, ((index + 1) / editedGoal.steps.length) * 100)
                          : Math.max(0, (index / editedGoal.steps.length) * 100)
                        setEditedGoal({ ...editedGoal, progress: newProgress })
                      }}
                    />
                    <span className="flex-1 text-sm">{step}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveStep(index)}
                      className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Add a new step..."
                  value={newStep}
                  onChange={(e) => setNewStep(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddStep()}
                />
                <Button onClick={handleAddStep} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Separator />

            {/* Reflection */}
            <div>
              <Label htmlFor="reflection">Weekly Reflection</Label>
              <Textarea
                id="reflection"
                placeholder="How did this week go? What did you learn? What would you do differently?"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                className="mt-1"
                rows={4}
              />
            </div>

            {/* Progress Visualization */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">{Math.round(editedGoal.progress)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${editedGoal.progress}%` }}
                />
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Check className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
