import type { Message, Session, Goal, KpiMetrics, CohortData, FunnelData, TopicData, Experiment } from "@/lib/types"

// Mock data
const mockSessions: Session[] = [
  {
    id: "1",
    title: "Morning anxiety check-in",
    startedAt: "2024-01-15T09:00:00Z",
    safetyFlag: false,
    messages: [],
  },
  {
    id: "2",
    title: "Sleep improvement strategies",
    startedAt: "2024-01-14T20:30:00Z",
    safetyFlag: false,
    messages: [],
  },
  {
    id: "3",
    title: "Work stress management",
    startedAt: "2024-01-14T14:15:00Z",
    safetyFlag: true,
    messages: [],
  },
]

const mockGoals: Goal[] = [
  {
    id: "1",
    title: "Practice daily meditation",
    why: "To reduce anxiety and improve focus throughout the day",
    steps: ["Find a quiet space", "Set up 10-minute timer", "Focus on breathing", "Track in journal"],
    dueDate: "2024-01-22T00:00:00Z",
    status: "in-progress",
    progress: 75,
  },
  {
    id: "2",
    title: "Establish better sleep routine",
    why: "Getting better sleep will help with my mood and energy levels",
    steps: ["No screens 1 hour before bed", "Read for 30 minutes", "Keep bedroom cool", "Wake up at same time"],
    dueDate: "2024-01-25T00:00:00Z",
    status: "todo",
    progress: 25,
  },
]

const mockKpis: KpiMetrics = {
  d7Retention: 68,
  goalCompletion: 73,
  sessionsPerWeek: 4.2,
  phqDeltaPct: 42,
}

const mockCohortData: CohortData[] = [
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

const mockFunnelData: FunnelData = {
  landing: 10000,
  firstSession: 3200,
  secondWithin72h: 1280,
}

const mockTopicsData: TopicData[] = [
  { date: "Jan 1", stress: 120, sleep: 80, anxiety: 95, relationships: 45 },
  { date: "Jan 8", stress: 135, sleep: 75, anxiety: 110, relationships: 52 },
  { date: "Jan 15", stress: 125, sleep: 90, anxiety: 105, relationships: 48 },
  { date: "Jan 22", stress: 140, sleep: 85, anxiety: 120, relationships: 55 },
  { date: "Jan 29", stress: 130, sleep: 95, anxiety: 115, relationships: 60 },
]

const mockExperiment: Experiment = {
  name: "Onboarding Flow Optimization",
  arms: [
    { key: "A", description: "Standard onboarding" },
    { key: "B", description: "Guided tutorial with tips" },
  ],
  userArm: "B",
  lift: 23,
}

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// API functions
export const api = {
  // Sessions
  async getSessions(): Promise<Session[]> {
    await delay(300)
    return [...mockSessions]
  },

  async getSession(id: string): Promise<Session | null> {
    await delay(200)
    return mockSessions.find((session) => session.id === id) || null
  },

  // Chat
  async sendMessage(sessionId: string, content: string): Promise<Message> {
    await delay(1000 + Math.random() * 1000) // 1-2 second delay

    const responses = [
      "Thank you for sharing that with me. I can hear that you're going through a difficult time. Let's explore some strategies that might help you manage these feelings.",
      "That sounds really challenging. It's completely normal to feel this way. Can you tell me more about what specifically has been bothering you?",
      "I appreciate you being so open with me. What you're experiencing is valid, and there are ways we can work through this together.",
      "It takes courage to talk about these feelings. Let's focus on some coping strategies that might help you feel more grounded.",
      "I understand this is difficult. Have you noticed any patterns in when these feelings tend to be stronger or weaker?",
    ]

    const response: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: responses[Math.floor(Math.random() * responses.length)],
      timestamp: new Date().toISOString(),
      latencyMs: Math.floor(1000 + Math.random() * 1000),
      model: "gpt-4-turbo",
    }

    return response
  },

  // Goals
  async getGoals(): Promise<Goal[]> {
    await delay(200)
    return [...mockGoals]
  },

  async createGoal(goal: Omit<Goal, "id">): Promise<Goal> {
    await delay(300)
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
    }
    mockGoals.push(newGoal)
    return newGoal
  },

  async updateGoal(id: string, updates: Partial<Goal>): Promise<Goal> {
    await delay(200)
    const goalIndex = mockGoals.findIndex((goal) => goal.id === id)
    if (goalIndex === -1) {
      throw new Error("Goal not found")
    }
    mockGoals[goalIndex] = { ...mockGoals[goalIndex], ...updates }
    return mockGoals[goalIndex]
  },

  async deleteGoal(id: string): Promise<void> {
    await delay(200)
    const goalIndex = mockGoals.findIndex((goal) => goal.id === id)
    if (goalIndex === -1) {
      throw new Error("Goal not found")
    }
    mockGoals.splice(goalIndex, 1)
  },

  // Analytics
  async getKpis(): Promise<KpiMetrics> {
    await delay(400)
    return { ...mockKpis }
  },

  async getCohortData(): Promise<CohortData[]> {
    await delay(300)
    return [...mockCohortData]
  },

  async getFunnelData(): Promise<FunnelData> {
    await delay(300)
    return { ...mockFunnelData }
  },

  async getTopicsData(): Promise<TopicData[]> {
    await delay(300)
    return [...mockTopicsData]
  },

  async getCurrentExperiment(): Promise<Experiment> {
    await delay(200)
    return { ...mockExperiment }
  },
}
