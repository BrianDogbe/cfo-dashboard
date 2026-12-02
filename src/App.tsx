import { Bell, CalendarDays, ChevronDown, Download, Moon, Sun } from "lucide-react"
import { useState, type ComponentType } from "react"

import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { OverviewView } from "@/components/dashboard/views/overview-view"
import { RevenueView } from "@/components/dashboard/views/revenue-view"
import { ExpensesView } from "@/components/dashboard/views/expenses-view"
import { CashFlowView } from "@/components/dashboard/views/cash-flow-view"
import { BudgetView } from "@/components/dashboard/views/budget-view"
import { ReportsView } from "@/components/dashboard/views/reports-view"
import { SettingsView } from "@/components/dashboard/views/settings-view"
import { AnalyticsView } from "@/components/dashboard/views/analytics-view"

import { useTheme } from "@/hooks/use-theme"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const dateRanges = [
  "Last 30 days",
  "Last 3 months",
  "Last 6 months",
  "This year",
]

const viewMap: Record<string, ComponentType> = {
  Overview: OverviewView,
  Revenue: RevenueView,
  Expenses: ExpensesView,
  "Cash Flow": CashFlowView,
  Budget: BudgetView,
  Reports: ReportsView,
  Settings: SettingsView,
  Analytics: AnalyticsView,
}

function App() {
  const { theme, toggleTheme } = useTheme()
  const [exporting, setExporting] = useState(false)
  const [dateRange, setDateRange] = useState("Last 6 months")
  const [activeNav, setActiveNav] = useState("Overview")

  const ActiveView = viewMap[activeNav] ?? OverviewView

  const handleExport = () => {
    setExporting(true)

    const csv = [
      ["Metric", "Value"],
      ["Total Revenue", "$842,500"],
      ["Total Expenses", "$421,300"],
      ["Net Profit", "$421,200"],
      ["Cash Balance", "$1.24M"],
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")

    link.href = url
    link.download = "cfo-financial-summary.csv"
    link.click()

    URL.revokeObjectURL(url)

    setTimeout(() => {
      setExporting(false)
    }, 800)
  }

  return (
    <SidebarProvider>
      <AppSidebar
        activeItem={activeNav}
        onNavigate={setActiveNav}
      />

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger />

            <Separator
              orientation="vertical"
              className="mr-2 h-4"
            />

            <div>
              <h1 className="text-sm font-semibold">
                {activeNav === "Overview"
                  ? "Financial Overview"
                  : activeNav}
              </h1>

              <p className="text-xs text-muted-foreground">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex h-8 items-center justify-center gap-2 rounded-md border bg-background px-3 text-sm font-medium shadow-xs transition-colors hover:bg-muted">
                <CalendarDays className="size-4" />
                {dateRange}
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                {dateRanges.map((range) => (
                  <DropdownMenuItem
                    key={range}
                    onClick={() => setDateRange(range)}
                  >
                    {range}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              disabled={exporting}
            >
              <Download className="mr-2 size-4" />
              {exporting ? "Exporting..." : "Export"}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-9"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="size-4" />
              ) : (
                <Sun className="size-4" />
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger className="relative inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-muted">
                <Bell className="size-4" />

                <span className="sr-only">Notifications</span>

                <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-red-500" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-80">
                <div className="px-2 py-2">
                  <p className="font-semibold">Notifications</p>
                  <p className="text-xs text-muted-foreground">
                    Recent financial activity
                  </p>
                </div>

                <DropdownMenuItem>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">
                      Invoice overdue
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Bright Solutions — $18,500
                    </span>
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">
                      Revenue target exceeded
                    </span>
                    <span className="text-xs text-muted-foreground">
                      September revenue is 12.8% above forecast.
                    </span>
                  </div>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">
                      Payment received
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Acme Corporation — $45,200
                    </span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Avatar className="size-8">
              <AvatarFallback>CFO</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-6 bg-muted/30 p-4 md:p-6">
          <ActiveView />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

export default App