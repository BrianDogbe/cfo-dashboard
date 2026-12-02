import {
  Banknote,
  Building2,
  CircleDollarSign,
  Users,
} from "lucide-react"

import { KpiCards } from "@/components/dashboard/kpi-cards"
import { DepartmentSpending } from "@/components/dashboard/department-spending"
import { ExpenseTrendChart } from "@/components/dashboard/expense-trend-chart"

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

const expenseKpis: Kpi[] = [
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
    title: "Operating Costs",
    value: "$263,100",
    change: "+3.1%",
    description: "vs. previous month",
    icon: Building2,
    direction: "up",
    positive: false,
  },
  {
    title: "Personnel Costs",
    value: "$158,000",
    change: "-1.8%",
    description: "vs. previous month",
    icon: Users,
    direction: "down",
    positive: true,
  },
  {
    title: "Cost per Unit",
    value: "$74.20",
    change: "-2.4%",
    description: "vs. previous month",
    icon: CircleDollarSign,
    direction: "down",
    positive: true,
  },
]

const expenseCategories = [
  { name: "Payroll", amount: 172000, budget: 180000 },
  { name: "Cloud & SaaS", amount: 52400, budget: 55000 },
  { name: "Marketing", amount: 64000, budget: 70000 },
  { name: "Office & Facilities", amount: 36300, budget: 45000 },
  { name: "Travel & Events", amount: 28200, budget: 30000 },
]

export function ExpensesView() {
  return (
    <>
      <SectionHeader
        title="Expenses"
        description="Monitor spending, manage cost categories, and optimize budgets."
        live
      />

      <KpiCards kpis={expenseKpis} />

      <div className="grid gap-6 xl:grid-cols-3">
        <DepartmentSpending />
        <ExpenseTrendChart />

        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Budget Utilization</CardTitle>
            <CardDescription>
              Spending vs. budget by category
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-5">
              {expenseCategories.map((cat) => {
                const pct = Math.round((cat.amount / cat.budget) * 100)

                return (
                  <div key={cat.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {cat.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ${(cat.amount / 1000).toFixed(1)}K / $
                        {(cat.budget / 1000).toFixed(1)}K
                      </span>
                    </div>

                    <Progress value={pct} />

                    <p className="mt-1 text-xs text-muted-foreground">
                      {pct}% used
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