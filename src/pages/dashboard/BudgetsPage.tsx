"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BudgetCard } from "@/components/budgets/budget-card"
import { BudgetModal } from "@/components/budgets/budget-modal"
import { Plus, Calendar, TrendingUp, AlertTriangle } from "lucide-react"

const budgets = [
  {
    id: 1,
    name: "Food & Dining",
    budget: 600,
    spent: 480,
    color: "bg-chart-1",
    icon: "🍽️",
    transactions: 24,
  },
  {
    id: 2,
    name: "Transportation",
    budget: 400,
    spent: 320,
    color: "bg-chart-2",
    icon: "🚗",
    transactions: 12,
  },
  {
    id: 3,
    name: "Entertainment",
    budget: 300,
    spent: 270,
    color: "bg-chart-3",
    icon: "🎮",
    transactions: 8,
  },
  {
    id: 4,
    name: "Shopping",
    budget: 500,
    spent: 150,
    color: "bg-chart-4",
    icon: "🛍️",
    transactions: 5,
  },
  {
    id: 5,
    name: "Utilities",
    budget: 250,
    spent: 220,
    color: "bg-chart-5",
    icon: "💡",
    transactions: 4,
  },
  {
    id: 6,
    name: "Healthcare",
    budget: 200,
    spent: 45,
    color: "bg-primary",
    icon: "🏥",
    transactions: 2,
  },
]

export default function BudgetsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBudget, setEditingBudget] = useState<number | null>(null)

  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0)
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
  const overBudgetCount = budgets.filter((b) => b.spent > b.budget).length
  const nearBudgetCount = budgets.filter(
    (b) => b.spent / b.budget >= 0.8 && b.spent <= b.budget
  ).length

  const handleEdit = (id: number) => {
    setEditingBudget(id)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingBudget(null)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Budgets</h1>
          <p className="text-muted-foreground">
            Set spending limits and track your progress each month.
          </p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Budget
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monthly Budget
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              ${totalBudget.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">April 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Spent
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              ${totalSpent.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {((totalSpent / totalBudget) * 100).toFixed(1)}% of budget used
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Remaining
            </CardTitle>
            <div className="h-4 w-4 rounded-full bg-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              ${(totalBudget - totalSpent).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Available to spend</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Alerts
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              {overBudgetCount + nearBudgetCount}
            </div>
            <p className="text-xs text-muted-foreground">
              {overBudgetCount} over, {nearBudgetCount} near limit
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget progress indicator */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-medium text-card-foreground">
              ${totalSpent.toLocaleString()} / ${totalBudget.toLocaleString()}
            </span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>10 days remaining this month</span>
            <span>{((totalSpent / totalBudget) * 100).toFixed(1)}% used</span>
          </div>
        </CardContent>
      </Card>

      {/* Budget cards grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {budgets.map((budget) => (
          <BudgetCard key={budget.id} budget={budget} onEdit={handleEdit} />
        ))}
      </div>

      {/* Budget modal */}
      <BudgetModal
        open={isModalOpen}
        onClose={handleCloseModal}
        editId={editingBudget}
      />
    </div>
  )
}
