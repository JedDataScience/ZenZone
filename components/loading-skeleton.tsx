"use client"

import { cn } from "@/lib/utils"
import { AnimalAvatar } from "@/components/animal-avatar"

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} />
}

interface MessageSkeletonProps {
  selectedAnimal?: {
    id: string
    name: string
    type: string
    emoji: string
    color: string
  }
}

export function MessageSkeleton({ selectedAnimal }: MessageSkeletonProps) {
  const defaultAnimal = {
    id: "luna-owl",
    name: "Luna",
    type: "Wise Owl",
    emoji: "🦉",
    color: "from-blue-200 to-purple-200",
  }

  return (
    <div className="flex gap-3">
      {selectedAnimal ? (
        <AnimalAvatar animal={selectedAnimal} size="sm" animated={false} />
      ) : (
        <AnimalAvatar animal={defaultAnimal} size="sm" animated={false} />
      )}
      <div className="flex flex-col gap-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}

export function GoalCardSkeleton() {
  return (
    <div className="p-4 border rounded-2xl space-y-3">
      <div className="flex items-start gap-3">
        <Skeleton className="h-4 w-4 rounded" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-2 w-full" />
        <div className="flex justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function KpiCardSkeleton() {
  return (
    <div className="p-6 border rounded-2xl space-y-2">
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </div>
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-3 w-20" />
    </div>
  )
}
