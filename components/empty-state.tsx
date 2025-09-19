"use client"

import type React from "react"
import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
  children?: React.ReactNode
}

export function EmptyState({ icon: Icon, title, description, action, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-balance">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-md text-balance">{description}</p>
      {action && (
        <Button
          onClick={action.onClick}
          variant="outline"
          className="border-primary/20 hover:bg-primary/5 bg-transparent"
        >
          {action.label}
        </Button>
      )}
      {children}
    </div>
  )
}
