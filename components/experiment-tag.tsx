"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

interface ExperimentTagProps {
  experiment: {
    name: string
    arms: Array<{
      key: string
      description: string
    }>
    userArm: string
    lift?: number
  }
}

export function ExperimentTag({ experiment }: ExperimentTagProps) {
  const userArmData = experiment.arms.find((arm) => arm.key === experiment.userArm)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">{experiment.name}</CardTitle>
            <CardDescription>Active A/B Test</CardDescription>
          </div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Arm {experiment.userArm}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium">Your Experience:</p>
            <p className="text-sm text-muted-foreground">{userArmData?.description}</p>
          </div>

          {experiment.lift !== undefined && (
            <div className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-950 rounded-lg">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-700 dark:text-green-300">
                {experiment.lift > 0 ? "+" : ""}
                {experiment.lift}% lift vs control
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-xs">
            {experiment.arms.map((arm) => (
              <div
                key={arm.key}
                className={`p-2 rounded border ${
                  arm.key === experiment.userArm ? "bg-primary/10 border-primary/20" : "bg-muted/50 border-border"
                }`}
              >
                <div className="font-medium">Arm {arm.key}</div>
                <div className="text-muted-foreground">{arm.description}</div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
