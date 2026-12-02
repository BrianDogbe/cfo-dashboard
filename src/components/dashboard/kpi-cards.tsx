import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  DollarSign,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export type Kpi = {
  title: string
  value: string
  change: string
  description: string
  icon: LucideIcon
  direction: "up" | "down"
  positive: boolean
}

const defaultKpis: Kpi[] = [
  {
    title: "Total Revenue",
    value: "$842,500",
    change: "+12.8%",
    description: "vs. previous month",
    icon: DollarSign,
    direction: "up",
    positive: true,
  },
  {
    title: "Total Expenses",
    value: "$421,300",
    change: "+4.2%",
    description: "vs. previous month",
    icon: Banknote,
    direction: "up",
    positive: false,
  },
  {
    title: "Net Profit",
    value: "$421,200",
    change: "+18.6%",
    description: "vs. previous month",
    icon: TrendingUp,
    direction: "up",
    positive: true,
  },
  {
    title: "Cash Balance",
    value: "$1.24M",
    change: "+8.4%",
    description: "vs. previous month",
    icon: Wallet,
    direction: "up",
    positive: true,
  },
]

export function KpiCards({ kpis = defaultKpis }: { kpis?: Kpi[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = kpi.icon
        const Arrow = kpi.direction === "up" ? ArrowUpRight : ArrowDownRight

        return (
          <Card
            key={kpi.title}
            className="transition-shadow duration-200 hover:shadow-md"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>

              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-4" />
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold tracking-tight">
                {kpi.value}
              </div>

              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant={kpi.positive ? "default" : "secondary"}
                  className={
                    !kpi.positive
                      ? "bg-destructive/10 text-destructive"
                      : "gap-1"
                  }
                >
                  <Arrow className="size-3" />
                  {kpi.change}
                </Badge>

                <span className="text-xs text-muted-foreground">
                  {kpi.description}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}