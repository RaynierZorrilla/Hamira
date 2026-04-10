"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const budgets = [
  { name: "Food & Dining", spent: 480, budget: 600, color: "bg-chart-1" },
  { name: "Transportation", spent: 320, budget: 400, color: "bg-chart-2" },
  { name: "Entertainment", spent: 270, budget: 300, color: "bg-chart-3" },
  { name: "Shopping", spent: 150, budget: 500, color: "bg-chart-4" },
]

export function BudgetOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-card-foreground">Budget Overview</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/dashboard/budgets" className="text-primary">
            Manage <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {budgets.map((budget) => {
            const percentage = (budget.spent / budget.budget) * 100
            const isOverBudget = percentage > 100
            const isNearBudget = percentage >= 80 && percentage <= 100

            return (
              <div key={budget.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-card-foreground">{budget.name}</span>
                  <span
                    className={cn(
                      "font-medium",
                      isOverBudget ? "text-destructive" : isNearBudget ? "text-warning" : "text-muted-foreground"
                    )}
                  >
                    ${budget.spent} / ${budget.budget}
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "absolute left-0 top-0 h-full rounded-full transition-all",
                      isOverBudget ? "bg-destructive" : isNearBudget ? "bg-warning" : budget.color
                    )}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
