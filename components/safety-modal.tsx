"use client"

import { AlertTriangle, Phone, MessageCircle, ExternalLink, Heart } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface SafetyModalProps {
  isOpen: boolean
  onClose: () => void
  onAcknowledge: () => void
}

export function SafetyModal({ isOpen, onClose, onAcknowledge }: SafetyModalProps) {
  const handleAcknowledge = () => {
    onAcknowledge()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-5 w-5" />
            Crisis Resources & Safety Information
          </DialogTitle>
          <DialogDescription>
            If you're experiencing a mental health crisis or having thoughts of self-harm, please reach out for
            immediate help.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Emergency Resources */}
          <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
            <CardHeader>
              <CardTitle className="text-red-800 dark:text-red-200 flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Emergency Resources
              </CardTitle>
              <CardDescription className="text-red-700 dark:text-red-300">
                If you are in immediate danger, please call emergency services.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a href="tel:911" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Call 911 - Emergency Services</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a href="tel:988" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Call 988 - Suicide & Crisis Lifeline</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Crisis Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                Crisis Support Lines
              </CardTitle>
              <CardDescription>24/7 support from trained counselors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a href="sms:741741" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Text HOME to 741741 - Crisis Text Line</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a
                  href="https://suicidepreventionlifeline.org/chat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Online Crisis Chat</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Additional Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Additional Support
              </CardTitle>
              <CardDescription>Professional help and community resources</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a
                  href="https://www.psychologytoday.com/us/therapists"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <span>Find a Therapist - Psychology Today</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a
                  href="https://www.nami.org/help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <span>NAMI - National Alliance on Mental Illness</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a
                  href="https://www.samhsa.gov/find-help/national-helpline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <span>SAMHSA National Helpline</span>
                  <ExternalLink className="h-4 w-4 ml-auto" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Separator />

          {/* Important Notice */}
          <div className="p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">Important Reminders</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Solace is not a replacement for professional mental health care</li>
              <li>• These resources are available 24/7 and are confidential</li>
              <li>• You are not alone - help is available and recovery is possible</li>
              <li>• If you're not in crisis but need support, consider reaching out to a mental health professional</li>
            </ul>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Close
            </Button>
            <Button onClick={handleAcknowledge} className="flex-1">
              I'm OK - Continue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
