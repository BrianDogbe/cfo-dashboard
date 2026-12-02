import {
  CheckCircle2,
  CircleAlert,
  ShieldCheck,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Progress } from "@/components/ui/progress"

const indicators = [
  {
    name: "Cash Position",
    value: 92,
    status: "Excellent",
    icon: ShieldCheck,
  },
  {
    name: "Profitability",
    value: 88,
    status: "Strong",
    icon: CheckCircle2,
  },
  {
    name: "Budget Control",
    value: 84,
    status: "Healthy",
    icon: CheckCircle2,
  },
  {
    name: "Liquidity",
    value: 76,
    status: "Good",
    icon: CircleAlert,
  },
]

export function FinancialHealth() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Financial Health</CardTitle>

        <CardDescription>
          Key indicators of overall financial performance
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {indicators.map((indicator) => {
            const Icon = indicator.icon

            return (
              <div key={indicator.name}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="size-4" />

                    <span className="text-sm font-medium">
                      {indicator.name}
                    </span>
                  </div>

                  <span className="text-sm font-semibold">
                    {indicator.value}%
                  </span>
                </div>

                <Progress value={indicator.value} />

                <p className="mt-1 text-xs text-muted-foreground">
                  {indicator.status}
                </p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}