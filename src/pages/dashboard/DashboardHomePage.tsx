import { StatCard } from "@/components/dashboard/stat-card"
import { OverviewChart } from "@/components/dashboard/overview-chart"
import { SpendingChart } from "@/components/dashboard/spending-chart"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { AIInsights } from "@/components/dashboard/ai-insights"
import { BudgetOverview } from "@/components/dashboard/budget-overview"
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, John</h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening with your finances today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Balance"
          value="$24,562.80"
          change={8.2}
          icon={Wallet}
          iconColor="text-primary"
          iconBgColor="bg-primary/10"
        />
        <StatCard
          title="Monthly Income"
          value="$6,200.00"
          change={12.5}
          icon={TrendingUp}
          iconColor="text-success"
          iconBgColor="bg-success/10"
        />
        <StatCard
          title="Monthly Expenses"
          value="$3,842.50"
          change={-4.3}
          icon={TrendingDown}
          iconColor="text-chart-2"
          iconBgColor="bg-chart-2/10"
        />
        <StatCard
          title="Total Savings"
          value="$8,450.00"
          change={15.8}
          icon={PiggyBank}
          iconColor="text-chart-3"
          iconBgColor="bg-chart-3/10"
        />
      </div>

      {/* Charts section */}
      <div className="grid gap-6 lg:grid-cols-3">
        <OverviewChart />
        <SpendingChart />
      </div>

      {/* Content grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentTransactions />
        <div className="space-y-6">
          <AIInsights />
          <BudgetOverview />
        </div>
      </div>
    </div>
  )
}
