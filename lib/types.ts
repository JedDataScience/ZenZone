export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
  latencyMs?: number
  model?: string
}

export interface Session {
  id: string
  title: string
  startedAt: string
  safetyFlag: boolean
  messages: Message[]
}

export interface Goal {
  id: string
  title: string
  why: string
  steps: string[]
  dueDate: string
  status: "todo" | "in-progress" | "completed"
  completedAt?: string
  progress: number
}

export interface KpiMetrics {
  d7Retention: number
  goalCompletion: number
  sessionsPerWeek: number
  phqDeltaPct: number
}

export interface CohortData {
  week: string
  delta: number
}

export interface FunnelData {
  landing: number
  firstSession: number
  secondWithin72h: number
}

export interface TopicData {
  date: string
  stress: number
  sleep: number
  anxiety: number
  relationships: number
}

export interface Experiment {
  name: string
  arms: Array<{
    key: string
    description: string
  }>
  userArm: string
  lift?: number
}
