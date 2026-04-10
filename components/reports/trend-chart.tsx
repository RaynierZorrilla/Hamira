"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { month: "Jan", balance: 18500 },
  { month: "Feb", balance: 20600 },
  { month: "Mar", balance: 22100 },
  { month: "Apr", balance: 24563 },
]

export function TrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Net Worth Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.17 155)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="oklch(0.55 0.17 155)" stopOpacity={0} />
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
                domain={["dataMin - 2000", "dataMax + 2000"]}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  return (
                    <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
                      <p className="mb-1 font-medium text-card-foreground">
                        {payload[0]?.payload?.month}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Balance:{" "}
                        <span className="font-medium text-primary">
                          ${payload[0]?.value?.toLocaleString()}
                        </span>
                      </p>
                    </div>
                  )
                }}
              />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="oklch(0.55 0.17 155)"
                strokeWidth={3}
                dot={{ fill: "oklch(0.55 0.17 155)", strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: "oklch(0.55 0.17 155)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="h-3 w-3 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">Total Balance</span>
        </div>
      </CardContent>
    </Card>
  )
}
