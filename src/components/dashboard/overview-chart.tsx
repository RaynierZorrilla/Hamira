"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { month: "Jan", income: 4200, expenses: 2800 },
  { month: "Feb", income: 4500, expenses: 3100 },
  { month: "Mar", income: 4100, expenses: 2900 },
  { month: "Apr", income: 4800, expenses: 3200 },
  { month: "May", income: 5200, expenses: 3000 },
  { month: "Jun", income: 5500, expenses: 3400 },
  { month: "Jul", income: 5100, expenses: 3100 },
  { month: "Aug", income: 5400, expenses: 3300 },
  { month: "Sep", income: 5800, expenses: 3500 },
  { month: "Oct", income: 5600, expenses: 3200 },
  { month: "Nov", income: 6000, expenses: 3600 },
  { month: "Dec", income: 6200, expenses: 3800 },
]

export function OverviewChart() {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">Income vs Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.17 155)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.55 0.17 155)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.15 220)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.15 220)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                tick={{ fill: "oklch(0.5 0.02 260)", fontSize: 12 }}
                axisLine={{ stroke: "oklch(0.92 0.005 240)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.5 0.02 260)", fontSize: 12 }}
                axisLine={{ stroke: "oklch(0.92 0.005 240)" }}
                tickLine={false}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload) return null
                  return (
                    <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                      <p className="mb-2 font-medium text-card-foreground">{payload[0]?.payload?.month}</p>
                      {payload.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          <span className="text-muted-foreground capitalize">{entry.dataKey}:</span>
                          <span className="font-medium text-card-foreground">
                            ${entry.value?.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                }}
              />
              <Area
                type="monotone"
                dataKey="income"
                stroke="oklch(0.55 0.17 155)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorIncome)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="oklch(0.65 0.15 220)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorExpenses)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "oklch(0.55 0.17 155)" }} />
            <span className="text-sm text-muted-foreground">Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: "oklch(0.65 0.15 220)" }} />
            <span className="text-sm text-muted-foreground">Expenses</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
