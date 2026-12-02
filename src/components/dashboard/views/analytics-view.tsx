import { KpiCards } from "@/components/dashboard/kpi-cards"
import { RevenueExpenseChart } from "@/components/dashboard/revenue-expense-chart"
import { CashFlowChart } from "@/components/dashboard/cash-flow-chart"
import { BudgetVsActual } from "@/components/dashboard/budget-vs-actual"
import { RevenueBreakdownChart } from "@/components/dashboard/revenue-breakdown-chart"
import { ExpenseTrendChart } from "@/components/dashboard/expense-trend-chart"
import { DepartmentSpending } from "@/components/dashboard/department-spending"

import { SectionHeader } from "./section-header"

export function AnalyticsView() {
  return (
    <>
      <SectionHeader
        title="Analytics"
        description="Deep-dive into financial data with interactive charts and comparisons."
        live
      />

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueExpenseChart />
        <CashFlowChart />
        <BudgetVsActual />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueBreakdownChart />
        <ExpenseTrendChart />
        <DepartmentSpending />
      </div>
    </>
  )
}