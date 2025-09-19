"use client"

import { useState } from "react"
import { ClipboardList, ArrowRight } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ScreeningModalProps {
  isOpen: boolean
  onComplete: (score: number) => void
  onClose: () => void
}

const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed, or the opposite being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead, or of hurting yourself",
]

const responseOptions = [
  { value: "0", label: "Not at all", score: 0 },
  { value: "1", label: "Several days", score: 1 },
  { value: "2", label: "More than half the days", score: 2 },
  { value: "3", label: "Nearly every day", score: 3 },
]

export function ScreeningModal({ isOpen, onComplete, onClose }: ScreeningModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [responses, setResponses] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)

  const progress = ((currentQuestion + 1) / phq9Questions.length) * 100
  const totalScore = Object.values(responses).reduce((sum, score) => sum + score, 0)

  const handleResponse = (score: number) => {
    setResponses((prev) => ({ ...prev, [currentQuestion]: score }))
  }

  const handleNext = () => {
    if (currentQuestion < phq9Questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleComplete = () => {
    onComplete(totalScore)
    onClose()
  }

  const getScoreInterpretation = (score: number) => {
    if (score <= 4) return { level: "Minimal", color: "text-green-600", description: "Minimal depression symptoms" }
    if (score <= 9) return { level: "Mild", color: "text-yellow-600", description: "Mild depression symptoms" }
    if (score <= 14) return { level: "Moderate", color: "text-orange-600", description: "Moderate depression symptoms" }
    if (score <= 19)
      return { level: "Moderately Severe", color: "text-red-600", description: "Moderately severe depression symptoms" }
    return { level: "Severe", color: "text-red-700", description: "Severe depression symptoms" }
  }

  if (showResults) {
    const interpretation = getScoreInterpretation(totalScore)

    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Screening Complete
            </DialogTitle>
            <DialogDescription>Thank you for completing the PHQ-9 screening.</DialogDescription>
          </DialogHeader>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{totalScore}/27</CardTitle>
              <CardDescription className={interpretation.color}>
                {interpretation.level} - {interpretation.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    This screening is for informational purposes only and is not a diagnostic tool. Please consult with
                    a healthcare professional for proper evaluation and treatment.
                  </p>
                </div>

                {totalScore >= 10 && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg">
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Your score suggests you may benefit from speaking with a mental health professional. Consider
                      reaching out for additional support.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Maybe Later
            </Button>
            <Button onClick={handleComplete} className="flex-1">
              Continue to Solace
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Mental Health Screening (PHQ-9)
          </DialogTitle>
          <DialogDescription>
            This brief questionnaire helps us understand your current mental health status to provide better support.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                Question {currentQuestion + 1} of {phq9Questions.length}
              </span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium leading-relaxed">
              Over the last 2 weeks, how often have you been bothered by{" "}
              <span className="text-primary">{phq9Questions[currentQuestion].toLowerCase()}</span>?
            </h3>

            <RadioGroup
              value={responses[currentQuestion]?.toString() || ""}
              onValueChange={(value) => handleResponse(Number.parseInt(value))}
            >
              {responseOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={responses[currentQuestion] === undefined}
              className="flex items-center gap-2"
            >
              {currentQuestion === phq9Questions.length - 1 ? "Complete" : "Next"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
