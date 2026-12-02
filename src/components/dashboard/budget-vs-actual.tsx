import {
  Bar,
  BarChart,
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

const budgetData = [
  { category: "Payroll", budget: 180000, actual: 172000 },
  { category: "Operations", budget: 95000, actual: 91000 },
  { category: "Marketing", budget: 70000, actual: 64000 },
  { category: "Technology", budget: 60000, actual: 58000 },
  { category: "Facilities", budget: 45000, actual: 36300 },
]

const formatCurrency = (value: number) => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }

  return `$${Math.round(value / 1000)}K`
}

export function BudgetVsActual() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Budget vs Actual</CardTitle>
        <CardDescription>
          Current spending compared with approved budget
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[320px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={budgetData}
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
                dataKey="category"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11 }}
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

              <Bar
                dataKey="budget"
                name="Budget"
                fill="currentColor"
                opacity={0.3}
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="actual"
                name="Actual"
                fill="currentColor"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}