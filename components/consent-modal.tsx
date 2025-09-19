"use client"

import { useState } from "react"
import { Check, Heart } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface ConsentModalProps {
  isOpen: boolean
  onConsent: () => void
}

export function ConsentModal({ isOpen, onConsent }: ConsentModalProps) {
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    dataUsage: false,
    notMedicalAdvice: false,
  })

  const allAgreed = Object.values(agreements).every(Boolean)

  const handleAgreementChange = (key: keyof typeof agreements, checked: boolean) => {
    setAgreements((prev) => ({ ...prev, [key]: checked }))
  }

  const handleContinue = () => {
    if (allAgreed) {
      onConsent()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && allAgreed && onConsent()}>
      <DialogContent className="modal-responsive max-h-[95vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Welcome to Healing Zoo
          </DialogTitle>
          <DialogDescription>
            Before we begin your healing journey with our animal companions, please review and agree to our terms and
            privacy practices.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[75vh] pr-2 sm:pr-4">
          <div className="space-y-6">
            {/* Important Notice */}
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Important Notice</h3>
              <p className="text-sm text-foreground">
                Healing Zoo is a self-help tool designed to support your mental wellness journey through compassionate
                animal companions. It is not a substitute for professional medical advice, diagnosis, or treatment. If
                you are experiencing a mental health crisis, please contact emergency services or a mental health
                professional immediately.
              </p>
            </div>

            {/* Terms and Conditions */}
            <div>
              <h3 className="font-semibold mb-3">Terms and Conditions</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  By using Healing Zoo, you acknowledge that this is an AI-powered self-help tool featuring animal
                  companions designed to provide general mental wellness support and guidance.
                </p>
                <p>
                  You understand that the AI responses are generated based on patterns in training data and should not
                  be considered professional medical or psychological advice.
                </p>
                <p>
                  You agree to use this service responsibly and understand that it is not appropriate for crisis
                  situations or severe mental health conditions requiring immediate professional intervention.
                </p>
              </div>
            </div>

            <Separator />

            {/* Privacy Policy */}
            <div>
              <h3 className="font-semibold mb-3">Privacy Policy</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Your privacy is important to us. We collect and process your data to provide personalized mental
                  health support and improve our services.
                </p>
                <p>
                  Your conversations with your animal companions are encrypted and stored securely. We do not share your
                  personal information with third parties without your explicit consent, except as required by law.
                </p>
                <p>
                  You have the right to access, modify, or delete your data at any time through your account settings.
                </p>
              </div>
            </div>

            <Separator />

            {/* Data Usage */}
            <div>
              <h3 className="font-semibold mb-3">Data Usage</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  We use your interaction data to personalize your experience and provide relevant insights about your
                  mental health journey.
                </p>
                <p>
                  Anonymized and aggregated data may be used to improve our AI models and develop better mental health
                  support tools.
                </p>
                <p>Your individual conversations and personal information remain private and confidential.</p>
              </div>
            </div>

            <Separator />

            {/* Agreement Checkboxes */}
            <div className="space-y-4">
              <h3 className="font-semibold mb-3">Agreements</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreements.terms}
                    onCheckedChange={(checked) => handleAgreementChange("terms", checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm leading-relaxed">
                    I have read and agree to the Terms and Conditions
                  </label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="privacy"
                    checked={agreements.privacy}
                    onCheckedChange={(checked) => handleAgreementChange("privacy", checked as boolean)}
                  />
                  <label htmlFor="privacy" className="text-sm leading-relaxed">
                    I have read and agree to the Privacy Policy
                  </label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="dataUsage"
                    checked={agreements.dataUsage}
                    onCheckedChange={(checked) => handleAgreementChange("dataUsage", checked as boolean)}
                  />
                  <label htmlFor="dataUsage" className="text-sm leading-relaxed">
                    I consent to the collection and use of my data as described
                  </label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="notMedicalAdvice"
                    checked={agreements.notMedicalAdvice}
                    onCheckedChange={(checked) => handleAgreementChange("notMedicalAdvice", checked as boolean)}
                  />
                  <label htmlFor="notMedicalAdvice" className="text-sm leading-relaxed">
                    I understand that Healing Zoo is not a substitute for professional medical advice
                  </label>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="pt-4 border-t">
          <Button onClick={handleContinue} disabled={!allAgreed} className="w-full">
            <Check className="h-4 w-4 mr-2" />
            Enter the Healing Zoo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
