"use client"

import { useState } from "react"
import { AlertTriangle, X, ExternalLink } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SafetyBannerProps {
  onOpenSafetyModal: () => void
}

export function SafetyBanner({ onOpenSafetyModal }: SafetyBannerProps) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <Alert className="mb-4 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
      <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
      <AlertDescription className="flex items-center justify-between">
        <div className="flex-1">
          <span className="text-amber-800 dark:text-amber-200">
            We've detected content that may indicate you're in distress. Your safety is our priority.
          </span>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <Button variant="outline" size="sm" onClick={onOpenSafetyModal}>
            See Safety Steps
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setDismissed(true)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}

export function SafetyResourceCard() {
  return (
    <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
      <CardHeader>
        <CardTitle className="text-amber-800 dark:text-amber-200 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Crisis Resources
        </CardTitle>
        <CardDescription className="text-amber-700 dark:text-amber-300">
          If you're experiencing a mental health crisis, please reach out for immediate help.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
            <a href="tel:988" className="flex items-center gap-2">
              <span>Call 988 - Suicide & Crisis Lifeline</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
            <a href="sms:741741" className="flex items-center gap-2">
              <span>Text HOME to 741741 - Crisis Text Line</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
        <p className="text-xs text-amber-700 dark:text-amber-300">
          Remember: Solace is not a replacement for professional mental health care or emergency services.
        </p>
      </CardContent>
    </Card>
  )
}
