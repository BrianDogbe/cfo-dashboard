import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  Flame,
  TrendingUp,
  Wallet,
} from "lucide-react"

import { KpiCards } from "@/components/dashboard/kpi-cards"
import { CashFlowChart } from "@/components/dashboard/cash-flow-chart"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { SectionHeader } from "./section-header"

import type { Kpi } from "@/components/dashboard/kpi-cards"

const cashFlowKpis: Kpi[] = [
  {
    title: "Operating Cash Flow",
    value: "$182,600",
    change: "+9.8%",
    description: "vs. previous month",
    icon: TrendingUp,
    direction: "up",
    positive: true,
  },
  {
    title: "Free Cash Flow",
    value: "$95,200",
    change: "+13.4%",
    description: "vs. previous month",
    icon: Banknote,
    direction: "up",
    positive: true,
  },
  {
    title: "Cash on Hand",
    value: "$1.24M",
    change: "+8.4%",
    description: "vs. previous month",
    icon: Wallet,
    direction: "up",
    positive: true,
  },
  {
    title: "Burn Rate",
    value: "$81,000",
    change: "-6.2%",
    description: "vs. previous month",
    icon: Flame,
    direction: "down",
    positive: true,
  },
]

const bankAccounts = [
  { name: "Operating Account", bank: "First National", balance: 842500, type: "Checking" },
  { name: "Payroll Account", bank: "First National", balance: 215000, type: "Checking" },
  { name: "Reserve Fund", bank: "Goldman Sachs", balance: 450000, type: "Savings" },
]

const cashPositions = [
  { label: "Beginning Balance", value: "$1,162,000" },
  { label: "Net Inflow", value: "+$182,600" },
  { label: "Investments", value: "-$104,600" },
  { label: "Ending Balance", value: "$1,240,000" },
]

export function CashFlowView() {
  return (
    <>
      <SectionHeader
        title="Cash Flow"
        description="Monitor cash inflows, outflows, and liquidity positions."
        live
      />

      <KpiCards kpis={cashFlowKpis} />

      <div className="grid gap-6 xl:grid-cols-3">
        <CashFlowChart />

        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Bank Accounts</CardTitle>
            <CardDescription>
              Current balances across all accounts
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {bankAccounts.map((acct) => (
                <div
                  key={acct.name}
                  className="flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {acct.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {acct.bank} &middot; {acct.type}
                    </p>
                  </div>

                  <p className="text-sm font-semibold">
                    ${acct.balance.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Cash Position</CardTitle>
            <CardDescription>
              Month-end cash movement summary
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {cashPositions.map((item) => {
                const isInflow = item.value.startsWith("+")

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                        {isInflow ? (
                          <ArrowDownLeft className="size-4 text-emerald-500" />
                        ) : item.value.startsWith("-") ? (
                          <ArrowUpRight className="size-4 text-rose-500" />
                        ) : (
                          <Wallet className="size-4" />
                        )}
                      </div>

                      <span className="text-sm font-medium">
                        {item.label}
                      </span>
                    </div>

                    <span
                      className={`text-sm font-semibold ${
                        isInflow
                          ? "text-emerald-600"
                          : item.value.startsWith("-")
                            ? "text-rose-600"
                            : ""
                      }`}
                    >
                      {item.value}
                    </span>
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