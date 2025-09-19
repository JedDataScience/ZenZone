"use client"

import { useState, useEffect } from "react"
import { Search, MessageCircle, Target, BarChart3, Plus, ClipboardList, Heart } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useRouter } from "next/navigation"

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onNewSession: () => void
  onAddGoal: () => void
  onOpenScreening: () => void
}

export function CommandPalette({ isOpen, onClose, onNewSession, onAddGoal, onOpenScreening }: CommandPaletteProps) {
  const router = useRouter()
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (!isOpen) {
      setSearch("")
    }
  }, [isOpen])

  const commands = [
    {
      group: "Actions",
      items: [
        {
          id: "new-session",
          title: "New Session",
          description: "Start a new chat session with your animal companion",
          icon: MessageCircle,
          action: () => {
            onNewSession()
            onClose()
          },
        },
        {
          id: "add-goal",
          title: "Add Healing Goal",
          description: "Create a new healing goal",
          icon: Plus,
          action: () => {
            onAddGoal()
            onClose()
          },
        },
        {
          id: "open-screening",
          title: "Open Screening",
          description: "Take a mental health screening",
          icon: ClipboardList,
          action: () => {
            onOpenScreening()
            onClose()
          },
        },
        {
          id: "choose-companion",
          title: "Choose Animal Companion",
          description: "Select or change your healing companion",
          icon: Heart,
          action: () => {
            router.push("/chat")
            onClose()
          },
        },
      ],
    },
    {
      group: "Navigation",
      items: [
        {
          id: "go-chat",
          title: "Go to Chat",
          description: "Navigate to chat with your companion",
          icon: MessageCircle,
          action: () => {
            router.push("/chat")
            onClose()
          },
        },
        {
          id: "go-goals",
          title: "Go to Goals",
          description: "Navigate to healing goals",
          icon: Target,
          action: () => {
            router.push("/goals")
            onClose()
          },
        },
        {
          id: "go-analytics",
          title: "Go to Analytics",
          description: "Navigate to progress analytics",
          icon: BarChart3,
          action: () => {
            router.push("/analytics")
            onClose()
          },
        },
      ],
    },
  ]

  const filteredCommands = commands
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <Command className="rounded-lg border-0 shadow-md">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandInput
              placeholder="Type a command or search..."
              value={search}
              onValueChange={setSearch}
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <CommandList className="max-h-[400px] overflow-y-auto">
            <CommandEmpty>No results found.</CommandEmpty>
            {filteredCommands.map((group) => (
              <CommandGroup key={group.group} heading={group.group}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.id}
                    onSelect={item.action}
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer"
                  >
                    <item.icon className="h-4 w-4" />
                    <div className="flex-1">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
