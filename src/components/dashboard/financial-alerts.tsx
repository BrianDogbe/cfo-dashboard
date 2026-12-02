import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const alerts = [
  {
    title: "Invoice overdue",
    description:
      "Bright Solutions has an outstanding invoice of $18,500.",
    type: "warning",
    icon: AlertTriangle,
  },
  {
    title: "Revenue target exceeded",
    description:
      "September revenue is currently 12.8% above forecast.",
    type: "success",
    icon: ArrowUpRight,
  },
  {
    title: "Payment received",
    description:
      "Acme Corporation paid invoice INV-2048.",
    type: "success",
    icon: CheckCircle2,
  },
  {
    title: "Budget review",
    description:
      "Technology spending is approaching its monthly limit.",
    type: "info",
    icon: Bell,
  },
]

export function FinancialAlerts() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Financial Alerts</CardTitle>

        <CardDescription>
          Important events requiring attention
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = alert.icon

            return (
              <div
                key={alert.title}
                className="flex gap-3 rounded-lg border p-3"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    {alert.title}
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {alert.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}