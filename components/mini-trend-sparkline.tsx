"use client"

import { LineChart, Line, ResponsiveContainer } from "recharts"

interface MiniTrendSparklineProps {
  data: Array<{ value: number }>
  color?: string
}

export function MiniTrendSparkline({ data, color = "#3b82f6" }: MiniTrendSparklineProps) {
  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} activeDot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}
