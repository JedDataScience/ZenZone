"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimalAvatarProps {
  animal: {
    id: string
    name: string
    type: string
    emoji: string
    color: string
  }
  size?: "sm" | "md" | "lg" | "xl"
  animated?: boolean
  className?: string
}

const sizeClasses = {
  sm: "w-8 h-8 text-lg",
  md: "w-12 h-12 text-2xl",
  lg: "w-16 h-16 text-3xl",
  xl: "w-24 h-24 text-5xl",
}

export function AnimalAvatar({ animal, size = "md", animated = true, className }: AnimalAvatarProps) {
  const animations = animated
    ? {
        initial: { scale: 1 },
        animate: {
          scale: [1, 1.05, 1],
          rotate: [0, 2, -2, 0],
        },
        transition: {
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse" as const,
          ease: "easeInOut",
        },
      }
    : {}

  return (
    <motion.div
      className={cn(
        `rounded-full bg-gradient-to-br ${animal.color} flex items-center justify-center shadow-md`,
        sizeClasses[size],
        className,
      )}
      {...animations}
    >
      <span className="select-none">{animal.emoji}</span>
    </motion.div>
  )
}
