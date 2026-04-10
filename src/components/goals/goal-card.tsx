"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Pencil, Trash2, Plus, Calendar, CheckCircle } from "lucide-react"

interface GoalCardProps {
  goal: {
    id: number
    name: string
    target: number
    saved: number
    deadline: string
    color: string
    icon: string
    monthlyContribution: number
    completed?: boolean
  }
  onEdit: (id: number) => void
  onContribute: (id: number) => void
}

export function GoalCard({ goal, onEdit, onContribute }: GoalCardProps) {
  const percentage = Math.min((goal.saved / goal.target) * 100, 100)
  const remaining = goal.target - goal.saved
  const isCompleted = goal.completed || percentage >= 100

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getDaysRemaining = () => {
    const deadline = new Date(goal.deadline)
    const today = new Date()
    const diff = deadline.getTime() - today.getTime()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return days
  }

  const daysRemaining = getDaysRemaining()
  const suggestedMonthly = remaining > 0 && daysRemaining > 0
    ? Math.ceil(remaining / (daysRemaining / 30))
    : 0

  return (
    <Card className={cn(
      "overflow-hidden transition-all hover:shadow-md",
      isCompleted && "border-success/30 bg-success/5"
    )}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">
            {goal.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-card-foreground">{goal.name}</h3>
              {isCompleted && (
                <Badge variant="secondary" className="bg-success/10 text-success">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Completed
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>Due {formatDate(goal.deadline)}</span>
            </div>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(goal.id)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit Goal
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress section */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-card-foreground">
              ${goal.saved.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">
              of ${goal.target.toLocaleString()}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full transition-all", goal.color)}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className={cn(
              "font-medium",
              isCompleted ? "text-success" : "text-muted-foreground"
            )}>
              {percentage.toFixed(0)}% complete
            </span>
            {!isCompleted && daysRemaining > 0 && (
              <span className="text-muted-foreground">
                {daysRemaining} days left
              </span>
            )}
          </div>
        </div>

        {/* Contribution suggestion */}
        {!isCompleted && (
          <div className="rounded-lg bg-muted/50 p-3">
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-card-foreground">Suggested monthly</p>
                <p className="text-muted-foreground">
                  ${suggestedMonthly.toLocaleString()}/month to reach goal
                </p>
              </div>
              <Button size="sm" onClick={() => onContribute(goal.id)}>
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>
        )}

        {/* Current contribution */}
        {!isCompleted && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Current monthly</span>
            <span className="font-medium text-card-foreground">
              ${goal.monthlyContribution.toLocaleString()}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
