"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const animals = [
  {
    id: "luna-owl",
    name: "Luna",
    type: "Wise Owl",
    personality: "Thoughtful & Patient",
    description: "Luna offers gentle wisdom and helps you reflect on your thoughts with patience and understanding.",
    color: "from-blue-200 to-purple-200",
    emoji: "🦉",
    specialties: ["Anxiety", "Self-reflection", "Mindfulness"],
  },
  {
    id: "sunny-dolphin",
    name: "Sunny",
    type: "Playful Dolphin",
    personality: "Energetic & Optimistic",
    description: "Sunny brings joy and positivity to every conversation, helping you find the bright side of life.",
    color: "from-cyan-200 to-blue-200",
    emoji: "🐬",
    specialties: ["Depression", "Motivation", "Joy"],
  },
  {
    id: "sage-elephant",
    name: "Sage",
    type: "Gentle Elephant",
    personality: "Calm & Nurturing",
    description: "Sage provides a safe space with infinite patience and helps you process difficult emotions.",
    color: "from-gray-200 to-blue-200",
    emoji: "🐘",
    specialties: ["Trauma", "Grief", "Emotional Support"],
  },
  {
    id: "ruby-fox",
    name: "Ruby",
    type: "Clever Fox",
    personality: "Creative & Insightful",
    description: "Ruby helps you discover new perspectives and creative solutions to life's challenges.",
    color: "from-orange-200 to-pink-200",
    emoji: "🦊",
    specialties: ["Problem-solving", "Creativity", "Relationships"],
  },
  {
    id: "zen-panda",
    name: "Zen",
    type: "Peaceful Panda",
    personality: "Serene & Balanced",
    description: "Zen guides you toward inner peace and helps you find balance in your daily life.",
    color: "from-green-200 to-blue-200",
    emoji: "🐼",
    specialties: ["Stress", "Balance", "Meditation"],
  },
  {
    id: "hope-butterfly",
    name: "Hope",
    type: "Graceful Butterfly",
    personality: "Transformative & Inspiring",
    description: "Hope helps you embrace change and discover your potential for growth and transformation.",
    color: "from-pink-200 to-purple-200",
    emoji: "🦋",
    specialties: ["Change", "Growth", "Self-discovery"],
  },
]

interface AnimalSelectorProps {
  onSelectAnimal: (animal: (typeof animals)[0]) => void
  selectedAnimal?: (typeof animals)[0]
}

export function AnimalSelector({ onSelectAnimal, selectedAnimal }: AnimalSelectorProps) {
  const [hoveredAnimal, setHoveredAnimal] = useState<string | null>(null)

  return (
    <div className="p-4 sm:p-6">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-responsive-lg font-bold text-foreground mb-2">Choose Your Healing Companion</h2>
        <p className="text-muted-foreground text-responsive-base max-w-2xl mx-auto">
          Each animal friend brings unique qualities to support your journey
        </p>
      </div>

      <div className="grid-responsive max-w-6xl mx-auto">
        {animals.map((animal) => (
          <motion.div
            key={animal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: animals.indexOf(animal) * 0.1 }}
            onHoverStart={() => setHoveredAnimal(animal.id)}
            onHoverEnd={() => setHoveredAnimal(null)}
          >
            <Card
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 touch-target ${
                selectedAnimal?.id === animal.id
                  ? "border-primary shadow-lg ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => onSelectAnimal(animal)}
            >
              <CardContent className="p-4 sm:p-6">
                <div
                  className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${animal.color} flex items-center justify-center text-3xl sm:text-4xl mb-3 sm:mb-4 mx-auto`}
                >
                  <motion.span
                    animate={hoveredAnimal === animal.id ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {animal.emoji}
                  </motion.span>
                </div>

                <div className="text-center">
                  <h3 className="font-bold text-base sm:text-lg text-foreground mb-1">{animal.name}</h3>
                  <p className="text-primary font-medium mb-2 text-sm sm:text-base">{animal.type}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 italic">{animal.personality}</p>
                  <p className="text-xs sm:text-sm text-foreground mb-3 sm:mb-4 leading-relaxed">{animal.description}</p>

                  <div className="flex flex-wrap gap-1 justify-center">
                    {animal.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {selectedAnimal && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-6 sm:mt-8">
          <Button size="lg" className="btn-responsive touch-target">
            Start Session with {selectedAnimal.name}
          </Button>
        </motion.div>
      )}
    </div>
  )
}
