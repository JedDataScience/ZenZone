"use client"
import { X, Zap, Tag, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface SessionInsightsDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const mockInsights = {
  topics: ["anxiety", "sleep", "work-stress", "coping-strategies"],
  metrics: {
    tokens: 1247,
    latency: "1.2s",
    model: "gpt-4-turbo",
  },
}

export function SessionInsightsDrawer({ isOpen, onClose }: SessionInsightsDrawerProps) {
  return (
    <div
      className={cn(
        "fixed inset-y-0 right-0 z-50 w-80 bg-background border-l shadow-lg transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full",
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Session Insights</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* Topic Tags */}
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Topics Discussed
              </h4>
              <div className="flex flex-wrap gap-2">
                {mockInsights.topics.map((topic) => (
                  <Badge key={topic} variant="secondary" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Performance Metrics */}
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Performance
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tokens Used</span>
                  <span className="text-sm font-medium">{mockInsights.metrics.tokens.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Avg Latency</span>
                  <span className="text-sm font-medium">{mockInsights.metrics.latency}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Model Info */}
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Model
              </h4>
              <Badge variant="outline" className="text-xs">
                {mockInsights.metrics.model}
              </Badge>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
