import { KpiCards } from "@/components/dashboard/kpi-cards"
import { RevenueExpenseChart } from "@/components/dashboard/revenue-expense-chart"
import { CashFlowChart } from "@/components/dashboard/cash-flow-chart"
import { BudgetVsActual } from "@/components/dashboard/budget-vs-actual"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { AccountsReceivable } from "@/components/dashboard/accounts-receivable"
import { AccountsPayable } from "@/components/dashboard/accounts-payable"
import { FinancialHealth } from "@/components/dashboard/financial-health"
import { FinancialAlerts } from "@/components/dashboard/financial-alerts"

import { SectionHeader } from "./section-header"

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

export function OverviewView() {
  return (
    <>
      <SectionHeader
        title={`${getGreeting()}, CFO`}
        description="Here's what's happening with your finances today."
        live
      />

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueExpenseChart />
        <CashFlowChart />
        <BudgetVsActual />
      </div>

      <div className="grid gap-6 2xl:grid-cols-2">
        <RecentTransactions />
        <div className="grid gap-6">
          <AccountsReceivable />
          <AccountsPayable />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <FinancialHealth />
        <FinancialAlerts />
      </div>
    </>
  )
}