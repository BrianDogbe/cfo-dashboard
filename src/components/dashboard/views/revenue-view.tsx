import {
  DollarSign,
  Repeat,
  Sparkles,
  Users,
} from "lucide-react"

import { KpiCards } from "@/components/dashboard/kpi-cards"
import { RevenueExpenseChart } from "@/components/dashboard/revenue-expense-chart"
import { RevenueBreakdownChart } from "@/components/dashboard/revenue-breakdown-chart"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { SectionHeader } from "./section-header"

import type { Kpi } from "@/components/dashboard/kpi-cards"

const revenueKpis: Kpi[] = [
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
    title: "Recurring Revenue",
    value: "$310,400",
    change: "+9.2%",
    description: "vs. previous month",
    icon: Repeat,
    direction: "up",
    positive: true,
  },
  {
    title: "New Business",
    value: "$534,100",
    change: "+15.4%",
    description: "vs. previous month",
    icon: Sparkles,
    direction: "up",
    positive: true,
  },
  {
    title: "Avg. Deal Size",
    value: "$28,400",
    change: "+6.1%",
    description: "vs. previous month",
    icon: Users,
    direction: "up",
    positive: true,
  },
]

const topClients = [
  {
    name: "Acme Corporation",
    revenue: 452000,
    invoices: 14,
    status: "Active",
  },
  {
    name: "Global Tech Ltd.",
    revenue: 218600,
    invoices: 8,
    status: "Active",
  },
  {
    name: "Bright Solutions",
    revenue: 97500,
    invoices: 4,
    status: "At Risk",
  },
  {
    name: "Horizon Media",
    revenue: 74200,
    invoices: 3,
    status: "Active",
  },
]

export function RevenueView() {
  return (
    <>
      <SectionHeader
        title="Revenue"
        description="Track your income streams and revenue performance."
        live
      />

      <KpiCards kpis={revenueKpis} />

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueExpenseChart />
        <RevenueBreakdownChart />

        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Top Clients</CardTitle>
            <CardDescription>
              Highest revenue contributors this period
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {topClients.map((client) => (
                <div
                  key={client.name}
                  className="flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {client.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {client.invoices} invoices
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      ${client.revenue.toLocaleString()}
                    </p>
                    <Badge
                      variant={
                        client.status === "Active"
                          ? "default"
                          : "secondary"
                      }
                      className="mt-1"
                    >
                      {client.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}