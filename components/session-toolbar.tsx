"use client"

import { Download, Square, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

interface SessionToolbarProps {
  onEndSession: () => void
  onReflect: () => void
  sessionActive?: boolean
}

export function SessionToolbar({ onEndSession, onReflect, sessionActive = true }: SessionToolbarProps) {
  const { toast } = useToast()

  const handleExportTranscript = () => {
    // Mock export functionality
    toast({
      description: "Transcript exported successfully",
    })
  }

  return (
    <div className="flex items-center gap-2 p-4 border-b bg-muted/30">
      <div className="flex items-center gap-2">
        {sessionActive && (
          <>
            <Button variant="outline" size="sm" onClick={onEndSession}>
              <Square className="h-3 w-3 mr-2" />
              End Session
            </Button>
            <Separator orientation="vertical" className="h-4" />
          </>
        )}
        <Button variant="outline" size="sm" onClick={handleExportTranscript}>
          <Download className="h-3 w-3 mr-2" />
          Export
        </Button>
        <Button variant="default" size="sm" onClick={onReflect}>
          <MessageSquare className="h-3 w-3 mr-2" />
          Reflect
        </Button>
      </div>
    </div>
  )
}
