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

const cashFlowData = [
  { month: "Jan", inflow: 580000, outflow: 350000 },
  { month: "Feb", inflow: 625000, outflow: 365000 },
  { month: "Mar", inflow: 690000, outflow: 390000 },
  { month: "Apr", inflow: 710000, outflow: 401000 },
  { month: "May", inflow: 765000, outflow: 410000 },
  { month: "Jun", inflow: 842500, outflow: 421300 },
]

const formatCurrency = (value: number) => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }

  return `$${Math.round(value / 1000)}K`
}

export function CashFlowChart() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Cash Flow</CardTitle>
        <CardDescription>
          Cash inflows and outflows over time
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[320px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={cashFlowData}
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
                width={60}
              />

              <Tooltip
                formatter={(value) =>
                  `$${Number(value).toLocaleString()}`
                }
              />

              <Area
                type="monotone"
                dataKey="inflow"
                name="Cash Inflow"
                fill="currentColor"
                fillOpacity={0.15}
                stroke="currentColor"
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="outflow"
                name="Cash Outflow"
                fill="currentColor"
                fillOpacity={0.08}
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