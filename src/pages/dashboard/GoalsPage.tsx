"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GoalCard } from "@/components/goals/goal-card"
import { GoalModal } from "@/components/goals/goal-modal"
import { ContributionModal } from "@/components/goals/contribution-modal"
import { Plus, Target, TrendingUp, Clock, CheckCircle } from "lucide-react"

const goals = [
  {
    id: 1,
    name: "Vacation Fund",
    target: 5000,
    saved: 3750,
    deadline: "2024-08-15",
    color: "bg-chart-1",
    icon: "✈️",
    monthlyContribution: 500,
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    name: "Emergency Fund",
    target: 10000,
    saved: 6200,
    deadline: "2024-12-31",
    color: "bg-chart-2",
    icon: "🛡️",
    monthlyContribution: 400,
    createdAt: "2023-06-15",
  },
  {
    id: 3,
    name: "New Laptop",
    target: 2000,
    saved: 800,
    deadline: "2024-06-01",
    color: "bg-chart-3",
    icon: "💻",
    monthlyContribution: 200,
    createdAt: "2024-02-01",
  },
  {
    id: 4,
    name: "Home Down Payment",
    target: 50000,
    saved: 12500,
    deadline: "2026-01-01",
    color: "bg-chart-4",
    icon: "🏠",
    monthlyContribution: 1000,
    createdAt: "2023-01-01",
  },
  {
    id: 5,
    name: "Car Maintenance",
    target: 1500,
    saved: 1500,
    deadline: "2024-04-01",
    color: "bg-chart-5",
    icon: "🚗",
    monthlyContribution: 150,
    createdAt: "2023-10-01",
    completed: true,
  },
]

export default function GoalsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isContributionModalOpen, setIsContributionModalOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState<number | null>(null)
  const [contributingGoal, setContributingGoal] = useState<number | null>(null)

  const activeGoals = goals.filter((g) => !g.completed)
  const completedGoals = goals.filter((g) => g.completed)
  const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0)
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0)
  const monthlyContributions = activeGoals.reduce(
    (sum, g) => sum + g.monthlyContribution,
    0
  )

  const handleEdit = (id: number) => {
    setEditingGoal(id)
    setIsModalOpen(true)
  }

  const handleContribute = (id: number) => {
    setContributingGoal(id)
    setIsContributionModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingGoal(null)
  }

  const handleCloseContributionModal = () => {
    setIsContributionModalOpen(false)
    setContributingGoal(null)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Financial Goals</h1>
          <p className="text-muted-foreground">
            Track your savings goals and watch your dreams become reality.
          </p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Goal
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Saved
            </CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              ${totalSaved.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {((totalSaved / totalTarget) * 100).toFixed(1)}% of all goals
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monthly Contributions
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              ${monthlyContributions.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Across {activeGoals.length} active goals
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Goals
            </CardTitle>
            <Clock className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              {activeGoals.length}
            </div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {completedGoals.length}
            </div>
            <p className="text-xs text-muted-foreground">Goals achieved</p>
          </CardContent>
        </Card>
      </div>

      {/* Active goals */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Active Goals</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeGoals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onEdit={handleEdit}
                onContribute={handleContribute}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Completed Goals
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {completedGoals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onEdit={handleEdit}
                onContribute={handleContribute}
              />
            ))}
          </div>
        </div>
      )}

      {/* Goal modal */}
      <GoalModal
        open={isModalOpen}
        onClose={handleCloseModal}
        editId={editingGoal}
      />

      {/* Contribution modal */}
      <ContributionModal
        open={isContributionModalOpen}
        onClose={handleCloseContributionModal}
        goalId={contributingGoal}
        goals={goals}
      />
    </div>
  )
}
