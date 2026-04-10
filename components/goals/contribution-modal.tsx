"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

interface ContributionModalProps {
  open: boolean
  onClose: () => void
  goalId: number | null
  goals: Array<{
    id: number
    name: string
    target: number
    saved: number
    icon: string
  }>
}

export function ContributionModal({
  open,
  onClose,
  goalId,
  goals,
}: ContributionModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [amount, setAmount] = useState("")

  const goal = goals.find((g) => g.id === goalId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setAmount("")
    onClose()
  }

  const quickAmounts = [50, 100, 250, 500]

  if (!goal) return null

  const remaining = goal.target - goal.saved
  const newTotal = goal.saved + (parseFloat(amount) || 0)
  const newPercentage = Math.min((newTotal / goal.target) * 100, 100)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <span className="text-xl">{goal.icon}</span>
            Add to {goal.name}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Current progress */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Current Progress</span>
              <span className="font-semibold text-card-foreground">
                ${goal.saved.toLocaleString()} / ${goal.target.toLocaleString()}
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${(goal.saved / goal.target) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              ${remaining.toLocaleString()} remaining to reach your goal
            </p>
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <Label htmlFor="amount">Contribution Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                className="pl-7 text-lg"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Quick amount buttons */}
          <div className="flex flex-wrap gap-2">
            {quickAmounts.map((quickAmount) => (
              <Button
                key={quickAmount}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAmount(quickAmount.toString())}
              >
                ${quickAmount}
              </Button>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAmount(remaining.toString())}
            >
              Full (${remaining.toLocaleString()})
            </Button>
          </div>

          {/* Preview */}
          {parseFloat(amount) > 0 && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm font-medium text-card-foreground">
                After this contribution:
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-lg font-bold text-primary">
                  ${newTotal.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">
                  {newPercentage.toFixed(1)}% complete
                </span>
              </div>
              {newPercentage >= 100 && (
                <p className="mt-2 text-sm font-medium text-success">
                  This will complete your goal!
                </p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !amount}>
              {isSubmitting && <Spinner className="mr-2 h-4 w-4" />}
              Add Contribution
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
