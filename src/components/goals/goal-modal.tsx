"use client"

import { useState, useEffect } from "react"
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

interface GoalModalProps {
  open: boolean
  onClose: () => void
  editId: number | null
}

const icons = ["✈️", "🏠", "🚗", "💻", "🛡️", "🎓", "💍", "🏖️", "📱", "🎯"]

const colors = [
  { value: "bg-chart-1", label: "Green" },
  { value: "bg-chart-2", label: "Blue" },
  { value: "bg-chart-3", label: "Yellow" },
  { value: "bg-chart-4", label: "Red" },
  { value: "bg-chart-5", label: "Purple" },
]

export function GoalModal({ open, onClose, editId }: GoalModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    target: "",
    deadline: "",
    monthlyContribution: "",
    icon: "🎯",
    color: "bg-chart-1",
  })

  useEffect(() => {
    if (editId) {
      // In a real app, fetch the goal data
      setFormData({
        name: "Vacation Fund",
        target: "5000",
        deadline: "2024-08-15",
        monthlyContribution: "500",
        icon: "✈️",
        color: "bg-chart-1",
      })
    } else {
      setFormData({
        name: "",
        target: "",
        deadline: "",
        monthlyContribution: "",
        icon: "🎯",
        color: "bg-chart-1",
      })
    }
  }, [editId, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    onClose()
  }

  // Calculate suggested monthly based on target and deadline
  const calculateSuggested = () => {
    if (!formData.target || !formData.deadline) return 0
    const target = parseFloat(formData.target)
    const deadline = new Date(formData.deadline)
    const today = new Date()
    const months = Math.max(
      1,
      (deadline.getFullYear() - today.getFullYear()) * 12 +
        (deadline.getMonth() - today.getMonth())
    )
    return Math.ceil(target / months)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {editId ? "Edit Goal" : "Create New Goal"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Icon selection */}
          <div className="space-y-2">
            <Label>Icon</Label>
            <div className="flex flex-wrap gap-2">
              {icons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all ${
                    formData.icon === icon
                      ? "bg-primary/10 ring-2 ring-primary"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                  onClick={() => setFormData({ ...formData, icon })}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Goal name */}
          <div className="space-y-2">
            <Label htmlFor="name">Goal Name</Label>
            <Input
              id="name"
              placeholder="e.g., Vacation Fund"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          {/* Target amount */}
          <div className="space-y-2">
            <Label htmlFor="target">Target Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="target"
                type="number"
                step="1"
                min="0"
                placeholder="0"
                className="pl-7"
                value={formData.target}
                onChange={(e) =>
                  setFormData({ ...formData, target: e.target.value })
                }
                required
              />
            </div>
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">Target Date</Label>
            <Input
              id="deadline"
              type="date"
              value={formData.deadline}
              onChange={(e) =>
                setFormData({ ...formData, deadline: e.target.value })
              }
              required
            />
          </div>

          {/* Monthly contribution */}
          <div className="space-y-2">
            <Label htmlFor="monthly">Monthly Contribution</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="monthly"
                type="number"
                step="1"
                min="0"
                placeholder="0"
                className="pl-7"
                value={formData.monthlyContribution}
                onChange={(e) =>
                  setFormData({ ...formData, monthlyContribution: e.target.value })
                }
              />
            </div>
            {calculateSuggested() > 0 && (
              <p className="text-xs text-muted-foreground">
                Suggested: ${calculateSuggested().toLocaleString()}/month to reach your goal on time
              </p>
            )}
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label>Color</Label>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className={`h-8 w-8 rounded-full ${color.value} transition-all ${
                    formData.color === color.value
                      ? "ring-2 ring-primary ring-offset-2"
                      : "hover:scale-110"
                  }`}
                  onClick={() => setFormData({ ...formData, color: color.value })}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Spinner className="mr-2 h-4 w-4" />}
              {editId ? "Save Changes" : "Create Goal"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
