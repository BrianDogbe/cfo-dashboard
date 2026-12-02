import {
  Bar,
  BarChart,
  Cell,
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

const spendingData = [
  { department: "Engineering", spent: 158000, color: "var(--chart-2)" },
  { department: "Sales", spent: 124000, color: "var(--chart-1)" },
  { department: "Marketing", spent: 98000, color: "var(--chart-4)" },
  { department: "Operations", spent: 76500, color: "var(--chart-3)" },
  { department: "Finance", spent: 52000, color: "var(--chart-5)" },
]

const formatCurrency = (value: number) =>
  `$${(value / 1000).toFixed(0)}K`

export function DepartmentSpending() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Department Spending</CardTitle>
        <CardDescription>
          Expenditure by department this period
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[260px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={spendingData}
              layout="vertical"
              margin={{
                top: 0,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <XAxis
                type="number"
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCurrency}
              />

              <YAxis
                type="category"
                dataKey="department"
                tickLine={false}
                axisLine={false}
                width={95}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                formatter={(value) =>
                  `$${Number(value).toLocaleString()}`
                }
              />

              <Bar
                dataKey="spent"
                radius={[0, 4, 4, 0]}
                barSize={18}
              >
                {spendingData.map((entry) => (
                  <Cell key={entry.department} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}