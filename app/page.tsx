"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Target, BarChart3, ArrowRight } from "lucide-react"
import { AnimalSelector } from "@/components/animal-selector"
import Link from "next/link"

export default function HomePage() {
  const [showAnimalSelector, setShowAnimalSelector] = useState(false)

  if (showAnimalSelector) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container-responsive py-4 sm:py-6 md:py-8">
          <AnimalSelector
            onSelectAnimal={() => {
              // Redirect to chat after selection
              window.location.href = "/chat"
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Hero Section */}
      <div className="container-responsive py-8 sm:py-12 md:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 shadow-lg"
          >
            <Heart className="text-white w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-responsive-xl font-bold text-foreground mb-4 sm:mb-6 text-balance"
          >
            Welcome to{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Healing Zoo
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-responsive-base text-muted-foreground mb-8 sm:mb-12 max-w-3xl mx-auto text-balance leading-relaxed"
          >
            Find comfort, support, and healing through compassionate conversations with your personal animal companion.
            Each friend brings unique wisdom to guide you on your mental wellness journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 max-w-2xl mx-auto"
          >
            <Button 
              size="lg" 
              className="btn-responsive touch-target" 
              onClick={() => setShowAnimalSelector(true)}
            >
              Choose Your Companion
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="btn-responsive touch-target border-primary/20 hover:bg-primary/5 bg-transparent"
              asChild
            >
              <Link href="/chat">Continue with Luna 🦉</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid-responsive max-w-6xl mx-auto"
        >
          <Card className="border-primary/10 hover:border-primary/20 transition-colors">
            <CardContent className="p-4 sm:p-6 md:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Compassionate Conversations</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Share your thoughts and feelings with animal companions who listen without judgment and offer gentle
                guidance.
              </p>
            </CardContent>
          </Card>

          <Card className="border-secondary/10 hover:border-secondary/20 transition-colors">
            <CardContent className="p-4 sm:p-6 md:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Target className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Healing Goals</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Set meaningful goals for your mental wellness journey and track your progress with supportive guidance.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/10 hover:border-primary/20 transition-colors">
            <CardContent className="p-4 sm:p-6 md:p-8 text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <BarChart3 className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Progress Insights</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Understand your healing journey through gentle analytics and celebrate your growth over time.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Animal Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 sm:mt-16 md:mt-20 text-center"
        >
          <h2 className="text-responsive-lg font-bold text-foreground mb-6 sm:mb-8">Meet Your Healing Companions</h2>
          <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 flex-wrap">
            {["🦉", "🐬", "🐘", "🦊", "🐼", "🦋"].map((emoji, index) => (
              <motion.div
                key={emoji}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, type: "spring", stiffness: 200 }}
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center text-2xl sm:text-3xl hover:scale-110 transition-transform cursor-pointer touch-target"
                onClick={() => setShowAnimalSelector(true)}
              >
                {emoji}
              </motion.div>
            ))}
          </div>
          <p className="text-muted-foreground mt-4 sm:mt-6 text-responsive-base max-w-2xl mx-auto">
            Each companion brings unique qualities to support your healing journey
          </p>
        </motion.div>
      </div>
    </div>
  )
}
