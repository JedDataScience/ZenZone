"use client"

import { useEffect } from "react"

interface KeyboardShortcuts {
  onCommandPalette: () => void
  onNewSession?: () => void
}

export function useKeyboardShortcuts({ onCommandPalette, onNewSession }: KeyboardShortcuts) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Command/Ctrl + K for command palette
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault()
        onCommandPalette()
      }

      // Command/Ctrl + N for new session
      if ((event.metaKey || event.ctrlKey) && event.key === "n" && onNewSession) {
        event.preventDefault()
        onNewSession()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onCommandPalette, onNewSession])
}
