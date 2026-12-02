import {
  CalendarCheck,
  CheckCircle2,
  DollarSign,
  Target,
} from "lucide-react"

import { KpiCards } from "@/components/dashboard/kpi-cards"
import { BudgetVsActual } from "@/components/dashboard/budget-vs-actual"
import { DepartmentSpending } from "@/components/dashboard/department-spending"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

import { SectionHeader } from "./section-header"

import type { Kpi } from "@/components/dashboard/kpi-cards"

const budgetKpis: Kpi[] = [
  {
    title: "Total Budget",
    value: "$1.20M",
    change: "FY 2026",
    description: "approved allocation",
    icon: Target,
    direction: "up",
    positive: true,
  },
  {
    title: "Amount Spent",
    value: "$421,300",
    change: "35.1%",
    description: "of total budget",
    icon: DollarSign,
    direction: "up",
    positive: true,
  },
  {
    title: "Remaining",
    value: "$778,700",
    change: "64.9%",
    description: "available to spend",
    icon: CheckCircle2,
    direction: "up",
    positive: true,
  },
  {
    title: "Budget Variance",
    value: "-2.3%",
    change: "Under",
    description: "vs. projected",
    icon: CalendarCheck,
    direction: "down",
    positive: true,
  },
]

const budgetAllocations = [
  { category: "Payroll", allocated: 720000, spent: 172000 },
  { category: "Operations", allocated: 240000, spent: 91000 },
  { category: "Marketing", allocated: 120000, spent: 64000 },
  { category: "Technology", allocated: 72000, spent: 58000 },
  { category: "Facilities", allocated: 48000, spent: 36300 },
]

export function BudgetView() {
  return (
    <>
      <SectionHeader
        title="Budget"
        description="Monitor budgets, track allocations, and stay within approved limits."
        live
      />

      <KpiCards kpis={budgetKpis} />

      <div className="grid gap-6 xl:grid-cols-3">
        <BudgetVsActual />
        <DepartmentSpending />

        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Budget Allocation</CardTitle>
            <CardDescription>
              Utilization by department
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-5">
              {budgetAllocations.map((b) => {
                const pct = Math.round((b.spent / b.allocated) * 100)

                return (
                  <div key={b.category}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {b.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ${(b.spent / 1000).toFixed(1)}K / $
                        {(b.allocated / 1000).toFixed(0)}K
                      </span>
                    </div>

                    <Progress value={pct} />

                    <p className="mt-1 text-xs text-muted-foreground">
                      {pct}% utilized
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}