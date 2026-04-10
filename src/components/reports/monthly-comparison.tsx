"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const comparisons = [
  {
    category: "Food & Dining",
    current: 600,
    previous: 520,
    change: 15.4,
  },
  {
    category: "Transportation",
    current: 380,
    previous: 420,
    change: -9.5,
  },
  {
    category: "Entertainment",
    current: 290,
    previous: 350,
    change: -17.1,
  },
  {
    category: "Shopping",
    current: 450,
    previous: 380,
    change: 18.4,
  },
  {
    category: "Utilities",
    current: 240,
    previous: 235,
    change: 2.1,
  },
  {
    category: "Healthcare",
    current: 150,
    previous: 200,
    change: -25.0,
  },
]

export function MonthlyComparison() {
  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4" />
    if (change < 0) return <TrendingDown className="h-4 w-4" />
    return <Minus className="h-4 w-4" />
  }

  const getTrendColor = (change: number, isExpense = true) => {
    // For expenses, negative change (spending less) is good
    if (isExpense) {
      if (change > 0) return "text-destructive"
      if (change < 0) return "text-success"
    } else {
      if (change > 0) return "text-success"
      if (change < 0) return "text-destructive"
    }
    return "text-muted-foreground"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Month-over-Month Comparison
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 border-b border-border pb-2 text-sm font-medium text-muted-foreground">
            <span>Category</span>
            <span className="text-right">This Month</span>
            <span className="text-right">Last Month</span>
            <span className="text-right">Change</span>
          </div>

          {/* Rows */}
          {comparisons.map((item) => (
            <div
              key={item.category}
              className="grid grid-cols-4 gap-4 text-sm"
            >
              <span className="font-medium text-card-foreground">
                {item.category}
              </span>
              <span className="text-right text-card-foreground">
                ${item.current.toLocaleString()}
              </span>
              <span className="text-right text-muted-foreground">
                ${item.previous.toLocaleString()}
              </span>
              <div
                className={cn(
                  "flex items-center justify-end gap-1",
                  getTrendColor(item.change)
                )}
              >
                {getTrendIcon(item.change)}
                <span>{Math.abs(item.change).toFixed(1)}%</span>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="grid grid-cols-4 gap-4 border-t border-border pt-4 text-sm font-semibold">
            <span className="text-card-foreground">Total</span>
            <span className="text-right text-card-foreground">
              $
              {comparisons
                .reduce((sum, item) => sum + item.current, 0)
                .toLocaleString()}
            </span>
            <span className="text-right text-muted-foreground">
              $
              {comparisons
                .reduce((sum, item) => sum + item.previous, 0)
                .toLocaleString()}
            </span>
            <div className="flex items-center justify-end gap-1 text-success">
              <TrendingDown className="h-4 w-4" />
              <span>0.8%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
