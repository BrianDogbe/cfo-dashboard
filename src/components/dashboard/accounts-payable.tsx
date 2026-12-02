import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"

const payables = [
  {
    vendor: "AWS Cloud Services",
    invoice: "BILL-3092",
    amount: 12800,
    due: "Sep 17, 2026",
    status: "Due Soon",
  },
  {
    vendor: "Office Supplies Co.",
    invoice: "BILL-3088",
    amount: 6400,
    due: "Sep 22, 2026",
    status: "Pending",
  },
  {
    vendor: "Digital Marketing Agency",
    invoice: "BILL-3079",
    amount: 9200,
    due: "Sep 10, 2026",
    status: "Overdue",
  },
]

export function AccountsPayable() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Accounts Payable</CardTitle>

        <CardDescription>
          Outstanding vendor payments
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {payables.map((item) => (
            <div
              key={item.invoice}
              className="flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {item.vendor}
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