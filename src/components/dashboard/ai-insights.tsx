"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Bot, Lightbulb, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const insights = [
  {
    id: 1,
    type: "tip",
    title: "Save More on Groceries",
    message: "You spent 15% more on groceries this month. Consider meal planning to reduce costs.",
    icon: Lightbulb,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    id: 2,
    type: "positive",
    title: "Great Progress!",
    message: "Your vacation fund is 75% complete. At this rate, you'll reach your goal 2 weeks early!",
    icon: TrendingUp,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    id: 3,
    type: "alert",
    title: "Budget Warning",
    message: "Entertainment spending is at 90% of budget with 10 days left in the month.",
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
]

export function AIInsights() {
  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-primary/5">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <CardTitle className="text-lg font-semibold text-card-foreground">AI Insights</CardTitle>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/dashboard/assistant" className="text-primary">
            Chat with AI <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="flex gap-3 rounded-lg border border-border bg-card p-3"
            >
              <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", insight.bgColor)}>
                <insight.icon className={cn("h-4 w-4", insight.color)} />
              </div>
              <div>
                <p className="font-medium text-card-foreground">{insight.title}</p>
                <p className="text-sm text-muted-foreground">{insight.message}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
