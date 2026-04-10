"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts"

const data = [
  { month: "Jan", income: 5200, expenses: 3100 },
  { month: "Feb", income: 5400, expenses: 3300 },
  { month: "Mar", income: 6200, expenses: 3500 },
  { month: "Apr", income: 5800, expenses: 3200 },
]

export function IncomeExpenseChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Income vs Expenses
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                      <p className="mb-2 font-medium text-card-foreground">
                        {payload[0]?.payload?.month}
                      </p>
                      {payload.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          <span className="text-muted-foreground capitalize">
                            {entry.dataKey}:
                          </span>
                          <span className="font-medium text-card-foreground">
                            ${entry.value?.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                }}
              />
              <Legend
                content={({ payload }) => (
                  <div className="mt-4 flex justify-center gap-6">
                    {payload?.map((entry, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-sm"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-sm capitalize text-muted-foreground">
                          {entry.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              />
              <Bar
                dataKey="income"
                fill="oklch(0.55 0.17 155)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                fill="oklch(0.65 0.15 220)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
