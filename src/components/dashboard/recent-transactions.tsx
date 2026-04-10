"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  ShoppingCart,
  Coffee,
  Home,
  Car,
  Briefcase,
  ArrowRight,
} from "lucide-react"
import { Link } from "react-router-dom"

const transactions = [
  {
    id: 1,
    description: "Grocery Store",
    category: "Food",
    amount: -85.50,
    date: "Today",
    icon: ShoppingCart,
  },
  {
    id: 2,
    description: "Salary Deposit",
    category: "Income",
    amount: 5200.00,
    date: "Yesterday",
    icon: Briefcase,
  },
  {
    id: 3,
    description: "Coffee Shop",
    category: "Food",
    amount: -12.40,
    date: "Yesterday",
    icon: Coffee,
  },
  {
    id: 4,
    description: "Rent Payment",
    category: "Housing",
    amount: -1500.00,
    date: "Apr 1",
    icon: Home,
  },
  {
    id: 5,
    description: "Uber Ride",
    category: "Transport",
    amount: -24.80,
    date: "Mar 30",
    icon: Car,
  },
]

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-card-foreground">Recent Transactions</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/dashboard/transactions" className="text-primary">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between rounded-lg p-2 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <transaction.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">{transaction.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={cn(
                    "font-semibold",
                    transaction.amount > 0 ? "text-success" : "text-card-foreground"
                  )}
                >
                  {transaction.amount > 0 ? "+" : ""}
                  ${Math.abs(transaction.amount).toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
