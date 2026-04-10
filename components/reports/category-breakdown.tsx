"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { name: "Housing", value: 4500, color: "oklch(0.55 0.17 155)" },
  { name: "Food & Dining", value: 1800, color: "oklch(0.65 0.15 220)" },
  { name: "Transportation", value: 1200, color: "oklch(0.7 0.18 85)" },
  { name: "Entertainment", value: 900, color: "oklch(0.6 0.2 25)" },
  { name: "Utilities", value: 720, color: "oklch(0.55 0.15 280)" },
  { name: "Other", value: 1407, color: "oklch(0.5 0.02 260)" },
]

const total = data.reduce((sum, item) => sum + item.value, 0)

export function CategoryBreakdown() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Expense Breakdown by Category
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="h-[220px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const item = payload[0].payload
                    return (
                      <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                        <p className="font-medium text-card-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          ${item.value.toLocaleString()} (
                          {((item.value / total) * 100).toFixed(1)}%)
                        </p>
                      </div>
                    )
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-card-foreground">
                    ${item.value.toLocaleString()}
                  </span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    ({((item.value / total) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
