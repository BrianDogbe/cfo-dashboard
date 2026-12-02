import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const expenseTrendData = [
  { month: "Jan", fixed: 170000, variable: 142000 },
  { month: "Feb", fixed: 170500, variable: 151000 },
  { month: "Mar", fixed: 171200, variable: 168000 },
  { month: "Apr", fixed: 171800, variable: 175000 },
  { month: "May", fixed: 172500, variable: 189000 },
  { month: "Jun", fixed: 173200, variable: 205000 },
]

const formatCurrency = (value: number) =>
  `$${(value / 1000).toFixed(0)}K`

export function ExpenseTrendChart() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Expense Trend</CardTitle>
        <CardDescription>
          Fixed and variable expenses over time
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[260px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={expenseTrendData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCurrency}
                width={55}
              />

              <Tooltip
                formatter={(value) =>
                  `$${Number(value).toLocaleString()}`
                }
              />

              <Area
                type="monotone"
                dataKey="fixed"
                name="Fixed Cost"
                fill="currentColor"
                fillOpacity={0.1}
                stroke="currentColor"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="variable"
                name="Variable Cost"
                fill="currentColor"
                fillOpacity={0.18}
                stroke="currentColor"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}