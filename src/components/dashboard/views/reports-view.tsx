import { useState } from "react"
import {
  Calendar,
  Download,
  FileBarChart,
  FileText,
  PieChart,
  TrendingUp,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { SectionHeader } from "./section-header"

type Report = {
  id: string
  title: string
  description: string
  date: string
  icon: typeof FileText
  status: "Ready" | "Processing"
  format: string
}

const reports: Report[] = [
  {
    id: "RPT-001",
    title: "Monthly Financial Summary",
    description:
      "Complete overview of revenue, expenses, profit margins, and cash flow.",
    date: "Sep 15, 2026",
    icon: FileBarChart,
    status: "Ready",
    format: "PDF",
  },
  {
    id: "RPT-002",
    title: "Revenue Analysis Q3",
    description:
      "Quarterly revenue breakdown by product line, region, and customer segment.",
    date: "Sep 14, 2026",
    icon: TrendingUp,
    status: "Ready",
    format: "XLSX",
  },
  {
    id: "RPT-003",
    title: "Expense Audit Report",
    description:
      "Detailed audit of all expenses with variance analysis and policy compliance.",
    date: "Sep 12, 2026",
    icon: FileText,
    status: "Ready",
    format: "PDF",
  },
  {
    id: "RPT-004",
    title: "Cash Flow Forecast",
    description:
      "12-month cash flow projection with scenario modelling and risk assessment.",
    date: "Sep 10, 2026",
    icon: PieChart,
    status: "Ready",
    format: "XLSX",
  },
  {
    id: "RPT-005",
    title: "Board Presentation Deck",
    description:
      "Executive summary slides prepared for the quarterly board meeting.",
    date: "Sep 8, 2026",
    icon: FileText,
    status: "Processing",
    format: "PPTX",
  },
]

function downloadCsv(title: string) {
  const csv = [
    ["Report", title],
    ["Generated", new Date().toISOString()],
    ["Status", "Complete"],
  ]
    .map((r) => r.join(","))
    .join("\n")

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${title.toLowerCase().replace(/\s+/g, "-")}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function ReportsView() {
  const [downloading, setDownloading] = useState<string | null>(null)

  const handleDownload = (report: Report) => {
    if (report.status === "Processing") return
    setDownloading(report.id)
    downloadCsv(report.title)
    setTimeout(() => setDownloading(null), 800)
  }

  return (
    <>
      <SectionHeader
        title="Reports"
        description="Access, generate, and download financial reports."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => {
          const Icon = report.icon

          return (
            <Card
              key={report.id}
              className="transition-shadow duration-200 hover:shadow-md"
            >
              <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <CardTitle className="text-sm font-semibold">
                    {report.title}
                  </CardTitle>

                  <CardDescription className="mt-1 flex items-center gap-2 text-xs">
                    <Calendar className="size-3" />
                    {report.date}
                    <Badge
                      variant={
                        report.status === "Ready"
                          ? "default"
                          : "secondary"
                      }
                      className="ml-auto"
                    >
                      {report.status}
                    </Badge>
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {report.description}
                </p>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={
                      report.status === "Processing" ||
                      downloading === report.id
                    }
                    onClick={() => handleDownload(report)}
                    className="gap-1.5"
                  >
                    <Download className="size-3" />
                    {downloading === report.id
                      ? "Downloading..."
                      : `Download ${report.format}`}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}