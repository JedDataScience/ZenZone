"use client"

import { KpiCard } from "@/components/kpi-card"
import { ChartCard } from "@/components/chart-card"
import { ExperimentTag } from "@/components/experiment-tag"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Mock data
const kpiData = {
  d7Retention: { value: 68, change: { value: 12, period: "last week" }, trend: "up" as const },
  goalCompletion: { value: 73, change: { value: -3, period: "last week" }, trend: "down" as const },
  sessionsPerWeek: { value: 4.2, change: { value: 8, period: "last week" }, trend: "up" as const },
  phqDeltaPct: { value: 42, change: { value: 15, period: "last week" }, trend: "up" as const },
}

const cohortData = [
  { week: "Week 0", delta: 0 },
  { week: "Week 1", delta: -2.1 },
  { week: "Week 2", delta: -3.8 },
  { week: "Week 3", delta: -5.2 },
  { week: "Week 4", delta: -6.9 },
  { week: "Week 5", delta: -8.1 },
  { week: "Week 6", delta: -9.3 },
  { week: "Week 7", delta: -10.2 },
  { week: "Week 8", delta: -11.1 },
]

const funnelData = [
  { stage: "Landing", users: 10000, conversion: 100 },
  { stage: "First Session", users: 3200, conversion: 32 },
  { stage: "Second within 72h", users: 1280, conversion: 12.8 },
]

const topicsData = [
  { date: "Jan 1", stress: 120, sleep: 80, anxiety: 95, relationships: 45 },
  { date: "Jan 8", stress: 135, sleep: 75, anxiety: 110, relationships: 52 },
  { date: "Jan 15", stress: 125, sleep: 90, anxiety: 105, relationships: 48 },
  { date: "Jan 22", stress: 140, sleep: 85, anxiety: 120, relationships: 55 },
  { date: "Jan 29", stress: 130, sleep: 95, anxiety: 115, relationships: 60 },
]

const experimentData = {
  name: "Onboarding Flow Optimization",
  arms: [
    { key: "A", description: "Standard onboarding" },
    { key: "B", description: "Guided tutorial with tips" },
  ],
  userArm: "B",
  lift: 23,
}

export default function AnalyticsPage() {
  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Analytics</h1>
          <p className="text-muted-foreground mt-1">Insights into your mental health journey and app performance</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard
            title="D7 Retention"
            value={kpiData.d7Retention.value}
            change={kpiData.d7Retention.change}
            trend={kpiData.d7Retention.trend}
            format="percentage"
          />
          <KpiCard
            title="Goal Completion Rate"
            value={kpiData.goalCompletion.value}
            change={kpiData.goalCompletion.change}
            trend={kpiData.goalCompletion.trend}
            format="percentage"
          />
          <KpiCard
            title="Avg Weekly Sessions"
            value={kpiData.sessionsPerWeek.value}
            change={kpiData.sessionsPerWeek.change}
            trend={kpiData.sessionsPerWeek.trend}
          />
          <KpiCard
            title="≥5-point PHQ-9 Delta"
            value={kpiData.phqDeltaPct.value}
            change={kpiData.phqDeltaPct.change}
            trend={kpiData.phqDeltaPct.trend}
            format="percentage"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cohort Chart */}
          <ChartCard title="PHQ-9 Improvement Over Time" subtitle="Average PHQ-9 score delta by week in program">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={cohortData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="week" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="delta"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Funnel Chart */}
          <ChartCard title="User Funnel" subtitle="Conversion through key milestones">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={funnelData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="stage" type="category" width={120} className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    name === "users" ? `${value} users` : `${value}%`,
                    name === "users" ? "Users" : "Conversion Rate",
                  ]}
                />
                <Bar dataKey="users" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Full Width Charts */}
        <div className="grid grid-cols-1 gap-6">
          {/* Topics Over Time */}
          <ChartCard title="Topic Discussion Trends" subtitle="Conversation topics over time">
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={topicsData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="stress"
                  stackId="1"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="sleep"
                  stackId="1"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="anxiety"
                  stackId="1"
                  stroke="hsl(var(--chart-3))"
                  fill="hsl(var(--chart-3))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="relationships"
                  stackId="1"
                  stroke="hsl(var(--chart-4))"
                  fill="hsl(var(--chart-4))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Experiment Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ExperimentTag experiment={experimentData} />
          </div>
          <div className="lg:col-span-2">
            {/* Additional experiment insights could go here */}
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>Additional experiment insights coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
