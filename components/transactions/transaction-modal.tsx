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
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Spinner } from "@/components/ui/spinner"

interface TransactionModalProps {
  open: boolean
  onClose: () => void
  editId: number | null
}

const categories = [
  { value: "salary", label: "Salary", type: "income" },
  { value: "freelance", label: "Freelance", type: "income" },
  { value: "investments", label: "Investments", type: "income" },
  { value: "food", label: "Food & Dining", type: "expense" },
  { value: "housing", label: "Housing", type: "expense" },
  { value: "transport", label: "Transportation", type: "expense" },
  { value: "entertainment", label: "Entertainment", type: "expense" },
  { value: "utilities", label: "Utilities", type: "expense" },
  { value: "shopping", label: "Shopping", type: "expense" },
  { value: "healthcare", label: "Healthcare", type: "expense" },
  { value: "debt", label: "Debt Payment", type: "debt" },
]

export function TransactionModal({ open, onClose, editId }: TransactionModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
    recurring: false,
  })

  useEffect(() => {
    if (editId) {
      // In a real app, fetch the transaction data
      setFormData({
        description: "Sample Transaction",
        amount: "100.00",
        type: "expense",
        category: "food",
        date: "2024-04-08",
        notes: "Sample notes",
        recurring: false,
      })
    } else {
      setFormData({
        description: "",
        amount: "",
        type: "expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
        notes: "",
        recurring: false,
      })
    }
  }, [editId, open])

  const filteredCategories = categories.filter(
    (cat) => cat.type === formData.type || formData.type === "debt" && cat.type === "debt"
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {editId ? "Edit Transaction" : "Add New Transaction"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type selection */}
          <div className="flex gap-2">
            {["income", "expense", "debt"].map((type) => (
              <Button
                key={type}
                type="button"
                variant={formData.type === type ? "default" : "outline"}
                className="flex-1 capitalize"
                onClick={() => setFormData({ ...formData, type, category: "" })}
              >
                {type}
              </Button>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            />
          </div>

          {/* Amount and Category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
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
                  className="pl-7"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {filteredCategories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional details..."
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          {/* Recurring toggle */}
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="font-medium text-card-foreground">Recurring Transaction</p>
              <p className="text-sm text-muted-foreground">
                This transaction repeats monthly
              </p>
            </div>
            <Switch
              checked={formData.recurring}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, recurring: checked })
              }
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Spinner className="mr-2 h-4 w-4" />}
              {editId ? "Save Changes" : "Add Transaction"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
