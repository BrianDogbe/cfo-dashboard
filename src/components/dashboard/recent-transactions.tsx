import {
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const transactions = [
  {
    id: "TXN-1048",
    description: "Enterprise Software License",
    category: "Technology",
    date: "Sep 15, 2026",
    amount: 28500,
    type: "income",
    status: "Completed",
  },
  {
    id: "TXN-1047",
    description: "Office Operations",
    category: "Operations",
    date: "Sep 14, 2026",
    amount: 12600,
    type: "expense",
    status: "Completed",
  },
  {
    id: "TXN-1046",
    description: "Client Payment — Acme Corp",
    category: "Revenue",
    date: "Sep 14, 2026",
    amount: 45200,
    type: "income",
    status: "Completed",
  },
  {
    id: "TXN-1045",
    description: "Marketing Campaign",
    category: "Marketing",
    date: "Sep 13, 2026",
    amount: 8750,
    type: "expense",
    status: "Pending",
  },
  {
    id: "TXN-1044",
    description: "Cloud Infrastructure",
    category: "Technology",
    date: "Sep 12, 2026",
    amount: 6300,
    type: "expense",
    status: "Completed",
  },
]

export function RecentTransactions() {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>
          Latest financial activity across your accounts
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableCaption className="sr-only">
            Recent financial transactions
            </TableCaption>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead>Transaction</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  Amount
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                        {transaction.type === "income" ? (
                          <ArrowDownLeft className="size-4" />
                        ) : (
                          <ArrowUpRight className="size-4" />
                        )}
                      </div>

                      <div>
                        <p className="font-medium">
                          {transaction.description}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {transaction.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {transaction.category}
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {transaction.date}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        transaction.status === "Completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {transaction.status}
                    </Badge>
                  </TableCell>

                  <TableCell
                    className={`text-right font-semibold ${
                      transaction.type === "income"
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}