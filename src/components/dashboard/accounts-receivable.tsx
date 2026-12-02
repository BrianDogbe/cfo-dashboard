import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"

const receivables = [
  {
    client: "Acme Corporation",
    invoice: "INV-2048",
    amount: 45200,
    due: "Sep 20, 2026",
    status: "Pending",
  },
  {
    client: "Global Tech Ltd.",
    invoice: "INV-2045",
    amount: 31800,
    due: "Sep 18, 2026",
    status: "Pending",
  },
  {
    client: "Bright Solutions",
    invoice: "INV-2039",
    amount: 18500,
    due: "Sep 12, 2026",
    status: "Overdue",
  },
]

export function AccountsReceivable() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Accounts Receivable</CardTitle>

        <CardDescription>
          Outstanding customer invoices
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {receivables.map((item) => (
            <div
              key={item.invoice}
              className="flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {item.client}
                </p>

                <p className="text-xs text-muted-foreground">
                  {item.invoice} • Due {item.due}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm font-semibold">
                  ${item.amount.toLocaleString()}
                </p>

                <Badge
                  variant={
                    item.status === "Overdue"
                      ? "destructive"
                      : "secondary"
                  }
                  className="mt-1"
                >
                  {item.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}