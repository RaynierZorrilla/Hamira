"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Pencil, Trash2, TrendingUp, AlertTriangle } from "lucide-react"

interface BudgetCardProps {
  budget: {
    id: number
    name: string
    budget: number
    spent: number
    color: string
    icon: string
    transactions: number
  }
  onEdit: (id: number) => void
}

export function BudgetCard({ budget, onEdit }: BudgetCardProps) {
  const percentage = (budget.spent / budget.budget) * 100
  const remaining = budget.budget - budget.spent
  const isOverBudget = percentage > 100
  const isNearBudget = percentage >= 80 && percentage <= 100

  const getStatusColor = () => {
    if (isOverBudget) return "text-destructive"
    if (isNearBudget) return "text-warning"
    return "text-success"
  }

  const getProgressColor = () => {
    if (isOverBudget) return "bg-destructive"
    if (isNearBudget) return "bg-warning"
    return budget.color
  }

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-xl">
            {budget.icon}
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">{budget.name}</h3>
            <p className="text-sm text-muted-foreground">
              {budget.transactions} transactions
            </p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(budget.id)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit Budget
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("h-full rounded-full transition-all", getProgressColor())}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              ${budget.spent.toLocaleString()} spent
            </span>
            <span className="font-medium text-card-foreground">
              ${budget.budget.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
          <div className="flex items-center gap-2">
            {isOverBudget ? (
              <AlertTriangle className="h-4 w-4 text-destructive" />
            ) : isNearBudget ? (
              <AlertTriangle className="h-4 w-4 text-warning" />
            ) : (
              <TrendingUp className="h-4 w-4 text-success" />
            )}
            <span className={cn("text-sm font-medium", getStatusColor())}>
              {isOverBudget
                ? `$${Math.abs(remaining).toLocaleString()} over budget`
                : `$${remaining.toLocaleString()} remaining`}
            </span>
          </div>
          <span className={cn("text-sm font-semibold", getStatusColor())}>
            {percentage.toFixed(0)}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
