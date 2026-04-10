"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronUp,
  ShoppingCart,
  Coffee,
  Home,
  Car,
  Briefcase,
  Gamepad2,
  Lightbulb,
  CreditCard,
  Heart,
  Shirt,
} from "lucide-react"

const categoryIcons: Record<string, React.ElementType> = {
  salary: Briefcase,
  freelance: Briefcase,
  food: ShoppingCart,
  coffee: Coffee,
  housing: Home,
  transport: Car,
  entertainment: Gamepad2,
  utilities: Lightbulb,
  debt: CreditCard,
  healthcare: Heart,
  shopping: Shirt,
}

const allTransactions = [
  {
    id: 1,
    description: "Monthly Salary",
    category: "salary",
    type: "income",
    amount: 5200.00,
    date: "2024-04-01",
    notes: "Regular monthly salary deposit",
    recurring: true,
  },
  {
    id: 2,
    description: "Grocery Shopping",
    category: "food",
    type: "expense",
    amount: 145.80,
    date: "2024-04-08",
    notes: "Weekly groceries from Whole Foods",
    recurring: false,
  },
  {
    id: 3,
    description: "Rent Payment",
    category: "housing",
    type: "expense",
    amount: 1500.00,
    date: "2024-04-01",
    notes: "Monthly apartment rent",
    recurring: true,
  },
  {
    id: 4,
    description: "Freelance Project",
    category: "freelance",
    type: "income",
    amount: 850.00,
    date: "2024-04-05",
    notes: "Logo design for startup client",
    recurring: false,
  },
  {
    id: 5,
    description: "Electric Bill",
    category: "utilities",
    type: "expense",
    amount: 89.50,
    date: "2024-04-03",
    notes: "March electricity usage",
    recurring: true,
  },
  {
    id: 6,
    description: "Netflix Subscription",
    category: "entertainment",
    type: "expense",
    amount: 15.99,
    date: "2024-04-02",
    notes: "Monthly streaming subscription",
    recurring: true,
  },
  {
    id: 7,
    description: "Gas Station",
    category: "transport",
    type: "expense",
    amount: 55.00,
    date: "2024-04-06",
    notes: "Tank refill",
    recurring: false,
  },
  {
    id: 8,
    description: "Credit Card Payment",
    category: "debt",
    type: "expense",
    amount: 300.00,
    date: "2024-04-07",
    notes: "Monthly credit card minimum payment",
    recurring: true,
  },
  {
    id: 9,
    description: "Coffee Shop",
    category: "coffee",
    type: "expense",
    amount: 6.50,
    date: "2024-04-08",
    notes: "Morning latte",
    recurring: false,
  },
  {
    id: 10,
    description: "Gym Membership",
    category: "healthcare",
    type: "expense",
    amount: 45.00,
    date: "2024-04-01",
    notes: "Monthly fitness membership",
    recurring: true,
  },
]

interface TransactionListProps {
  searchQuery: string
  typeFilter: string
  categoryFilter: string
  onEdit: (id: number) => void
}

export function TransactionList({
  searchQuery,
  typeFilter,
  categoryFilter,
  onEdit,
}: TransactionListProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filteredTransactions = allTransactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || transaction.type === typeFilter
    const matchesCategory =
      categoryFilter === "all" || transaction.category === categoryFilter
    return matchesSearch && matchesType && matchesCategory
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case "income":
        return "bg-success/10 text-success"
      case "expense":
        return "bg-destructive/10 text-destructive"
      case "debt":
        return "bg-warning/10 text-warning"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <Card>
      <CardContent className="p-0">
        {/* Header */}
        <div className="hidden border-b border-border bg-muted/50 px-6 py-3 sm:grid sm:grid-cols-[1fr,120px,120px,100px,48px]">
          <span className="text-sm font-medium text-muted-foreground">Description</span>
          <span className="text-sm font-medium text-muted-foreground">Category</span>
          <span className="text-sm font-medium text-muted-foreground">Date</span>
          <span className="text-right text-sm font-medium text-muted-foreground">Amount</span>
          <span></span>
        </div>

        {/* Transactions */}
        <div className="divide-y divide-border">
          {filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-lg font-medium text-foreground">No transactions found</p>
              <p className="text-muted-foreground">
                Try adjusting your filters or add a new transaction.
              </p>
            </div>
          ) : (
            filteredTransactions.map((transaction) => {
              const Icon = categoryIcons[transaction.category] || ShoppingCart
              const isExpanded = expandedId === transaction.id

              return (
                <div key={transaction.id}>
                  <div
                    className="flex cursor-pointer items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/30 sm:grid sm:grid-cols-[1fr,120px,120px,100px,48px]"
                    onClick={() => setExpandedId(isExpanded ? null : transaction.id)}
                  >
                    {/* Description */}
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <Icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-card-foreground">
                          {transaction.description}
                        </p>
                        <div className="flex items-center gap-2 sm:hidden">
                          <Badge
                            variant="secondary"
                            className={cn("text-xs capitalize", getTypeColor(transaction.type))}
                          >
                            {transaction.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(transaction.date)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="hidden sm:block">
                      <Badge
                        variant="secondary"
                        className={cn("capitalize", getTypeColor(transaction.type))}
                      >
                        {transaction.type}
                      </Badge>
                    </div>

                    {/* Date */}
                    <div className="hidden text-sm text-muted-foreground sm:block">
                      {formatDate(transaction.date)}
                    </div>

                    {/* Amount */}
                    <div
                      className={cn(
                        "text-right font-semibold",
                        transaction.type === "income"
                          ? "text-success"
                          : "text-card-foreground"
                      )}
                    >
                      {transaction.type === "income" ? "+" : "-"}$
                      {transaction.amount.toFixed(2)}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEdit(transaction.id)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-border bg-muted/20 px-6 py-4">
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Category</p>
                          <p className="capitalize text-card-foreground">{transaction.category}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Recurring</p>
                          <p className="text-card-foreground">{transaction.recurring ? "Yes" : "No"}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Notes</p>
                          <p className="text-card-foreground">{transaction.notes || "No notes"}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
