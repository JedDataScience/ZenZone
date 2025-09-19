"use client"

import { create } from "zustand"
import type { KpiMetrics, CohortData, FunnelData, TopicData, Experiment } from "@/lib/types"
import { api } from "@/services/api"

interface AnalyticsState {
  kpis: KpiMetrics | null
  cohortData: CohortData[]
  funnelData: FunnelData | null
  topicsData: TopicData[]
  currentExperiment: Experiment | null
  isLoading: boolean
  error: string | null

  // Actions
  loadKpis: () => Promise<void>
  loadCohortData: () => Promise<void>
  loadFunnelData: () => Promise<void>
  loadTopicsData: () => Promise<void>
  loadCurrentExperiment: () => Promise<void>
  loadAllAnalytics: () => Promise<void>
  clearError: () => void
}

export const useAnalyticsStore = create<AnalyticsState>()((set, get) => ({
  kpis: null,
  cohortData: [],
  funnelData: null,
  topicsData: [],
  currentExperiment: null,
  isLoading: false,
  error: null,

  loadKpis: async () => {
    try {
      set({ isLoading: true, error: null })
      const kpis = await api.getKpis()
      set({ kpis, isLoading: false })
    } catch (error) {
      set({ error: "Failed to load KPIs", isLoading: false })
    }
  },

  loadCohortData: async () => {
    try {
      const cohortData = await api.getCohortData()
      set({ cohortData })
    } catch (error) {
      set({ error: "Failed to load cohort data" })
    }
  },

  loadFunnelData: async () => {
    try {
      const funnelData = await api.getFunnelData()
      set({ funnelData })
    } catch (error) {
      set({ error: "Failed to load funnel data" })
    }
  },

  loadTopicsData: async () => {
    try {
      const topicsData = await api.getTopicsData()
      set({ topicsData })
    } catch (error) {
      set({ error: "Failed to load topics data" })
    }
  },

  loadCurrentExperiment: async () => {
    try {
      const currentExperiment = await api.getCurrentExperiment()
      set({ currentExperiment })
    } catch (error) {
      set({ error: "Failed to load experiment data" })
    }
  },

  loadAllAnalytics: async () => {
    try {
      set({ isLoading: true, error: null })
      const [kpis, cohortData, funnelData, topicsData, currentExperiment] = await Promise.all([
        api.getKpis(),
        api.getCohortData(),
        api.getFunnelData(),
        api.getTopicsData(),
        api.getCurrentExperiment(),
      ])

      set({
        kpis,
        cohortData,
        funnelData,
        topicsData,
        currentExperiment,
        isLoading: false,
      })
    } catch (error) {
      set({ error: "Failed to load analytics data", isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))
