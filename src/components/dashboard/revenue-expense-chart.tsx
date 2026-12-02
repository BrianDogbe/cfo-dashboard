import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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

const financialData = [
  { month: "Jan", revenue: 580000, expenses: 350000 },
  { month: "Feb", revenue: 625000, expenses: 365000 },
  { month: "Mar", revenue: 690000, expenses: 390000 },
  { month: "Apr", revenue: 710000, expenses: 401000 },
  { month: "May", revenue: 765000, expenses: 410000 },
  { month: "Jun", revenue: 842500, expenses: 421300 },
]

const formatCurrency = (value: number) => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }

  return `$${Math.round(value / 1000)}K`
}

export function RevenueExpenseChart() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Revenue vs Expenses</CardTitle>
        <CardDescription>
          Monthly financial performance for the first half of the year
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[350px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={financialData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCurrency}
                width={60}
              />

              <Tooltip
                formatter={(value) =>
                  `$${Number(value).toLocaleString()}`
                }
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />

              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}