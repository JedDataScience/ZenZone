"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { AppSidebar } from "@/components/app-sidebar"
import { HeaderBar } from "@/components/header-bar"
import { CommandPalette } from "@/components/command-palette"
import { ConsentModal } from "@/components/consent-modal"
import { ScreeningModal } from "@/components/screening-modal"
import { SafetyModal } from "@/components/safety-modal"
import { Button } from "@/components/ui/button"
import { Menu, Settings } from "lucide-react"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { useChatStore } from "@/state/chat-store"
import { useToast } from "@/hooks/use-toast"

const pageTitle = {
  "/chat": "Chat",
  "/goals": "Goals",
  "/analytics": "Analytics",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true) // Start with sidebar collapsed for minimal look
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [consentModalOpen, setConsentModalOpen] = useState(false)
  const [screeningModalOpen, setScreeningModalOpen] = useState(false)
  const [safetyModalOpen, setSafetyModalOpen] = useState(false)
  const [showControls, setShowControls] = useState(false) // Add state to toggle UI controls
  const pathname = usePathname()
  const { createSession } = useChatStore()
  const { toast } = useToast()

  // Check if user has given consent on first visit
  useEffect(() => {
    const hasConsented = localStorage.getItem("healing-zoo-consent")
    if (!hasConsented) {
      setConsentModalOpen(true)
    }
  }, [])

  const handleConsent = () => {
    localStorage.setItem("healing-zoo-consent", "true")
    setConsentModalOpen(false)
    // Show screening modal after consent
    setTimeout(() => setScreeningModalOpen(true), 500)
  }

  const handleScreeningComplete = (score: number) => {
    localStorage.setItem("healing-zoo-screening-score", score.toString())
    localStorage.setItem("healing-zoo-screening-date", new Date().toISOString())
    toast({
      description: "Screening completed. Thank you for sharing this information with us.",
    })
  }

  const handleNewSession = async () => {
    await createSession()
    toast({
      description: "New session started with your animal companion! 🐾",
    })
  }

  const handleAddGoal = () => {
    // This would trigger the goals page to show the add goal form
    toast({
      description: "Navigate to Goals to add a new healing goal",
    })
  }

  const handleOpenScreening = () => {
    setScreeningModalOpen(true)
  }

  useKeyboardShortcuts({
    onCommandPalette: () => setCommandPaletteOpen(true),
    onNewSession: handleNewSession,
  })

  return (
    <div className="flex h-screen bg-primary/30">
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="hidden sm:block"
          >
            <AppSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col overflow-hidden">
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <HeaderBar title={pageTitle[pathname as keyof typeof pageTitle] || "Healing Zoo"} />
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-1 overflow-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="fixed top-2 left-2 sm:top-4 sm:left-4 z-50"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
          >
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full shadow-lg hover:shadow-xl transition-all bg-white/80 hover:bg-white/90 backdrop-blur-sm touch-target"
              onClick={() => setShowControls(!showControls)}
            >
              {showControls ? <Settings className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </motion.div>
        </main>

        <AnimatePresence>
          {showControls && (
            <motion.div
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <Button
                size="lg"
                className="rounded-full shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90 touch-target text-sm sm:text-base"
                onClick={handleNewSession}
              >
                New Session
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNewSession={handleNewSession}
        onAddGoal={handleAddGoal}
        onOpenScreening={handleOpenScreening}
      />

      <ConsentModal isOpen={consentModalOpen} onConsent={handleConsent} />

      <ScreeningModal
        isOpen={screeningModalOpen}
        onComplete={handleScreeningComplete}
        onClose={() => setScreeningModalOpen(false)}
      />

      <SafetyModal
        isOpen={safetyModalOpen}
        onClose={() => setSafetyModalOpen(false)}
        onAcknowledge={() => {
          toast({
            description: "Thank you for acknowledging the safety information.",
          })
        }}
      />
    </div>
  )
}
