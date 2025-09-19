"use client"

import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: string | number
  change?: {
    value: number
    period: string
  }
  trend?: "up" | "down" | "neutral"
  format?: "percentage" | "number" | "currency"
}

export function KpiCard({ title, value, change, trend, format = "number" }: KpiCardProps) {
  const formatValue = (val: string | number) => {
    if (format === "percentage") {
      return `${val}%`
    }
    if (format === "currency") {
      return `$${val}`
    }
    return val.toString()
  }

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-green-600 dark:text-green-400"
      case "down":
        return "text-red-600 dark:text-red-400"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {getTrendIcon()}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue(value)}</div>
        {change && (
          <p className={cn("text-xs flex items-center gap-1 mt-1", getTrendColor())}>
            <span>
              {change.value > 0 ? "+" : ""}
              {change.value}% from {change.period}
            </span>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
