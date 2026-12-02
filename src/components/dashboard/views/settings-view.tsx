import { useState } from "react"
import { Moon, Sun } from "lucide-react"

import { useTheme } from "@/hooks/use-theme"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { SectionHeader } from "./section-header"

export function SettingsView() {
  const { theme, toggleTheme } = useTheme()
  const [saved, setSaved] = useState(false)

  const [company, setCompany] = useState({
    name: "CFO Command Inc.",
    email: "finance@cfo-command.com",
    phone: "+1 (555) 234-5678",
  })

  const [notifications, setNotifications] = useState({
    overdueInvoices: true,
    revenueAlerts: true,
    budgetWarnings: true,
    weeklyDigest: false,
    monthlyReport: true,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <SectionHeader
        title="Settings"
        description="Manage company profile, appearance, and notification preferences."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="transition-shadow duration-200 hover:shadow-md">
          <CardHeader>
            <CardTitle>Company Profile</CardTitle>
            <CardDescription>
              Basic information about your organization.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Company Name
              </label>
              <Input
                value={company.name}
                onChange={(e) =>
                  setCompany({ ...company, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Finance Email
              </label>
              <Input
                type="email"
                value={company.email}
                onChange={(e) =>
                  setCompany({ ...company, email: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Phone</label>
              <Input
                type="tel"
                value={company.phone}
                onChange={(e) =>
                  setCompany({ ...company, phone: e.target.value })
                }
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="transition-shadow duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>
                Toggle between light and dark mode.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {theme === "light" ? (
                    <Sun className="size-4" />
                  ) : (
                    <Moon className="size-4" />
                  )}
                  <span className="text-sm font-medium">
                    {theme === "light" ? "Light Mode" : "Dark Mode"}
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleTheme}
                >
                  Switch to {theme === "light" ? "Dark" : "Light"}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-shadow duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Choose which alerts you want to receive.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {(
                Object.keys(notifications) as Array<
                  keyof typeof notifications
                >
              ).map((key) => {
                const label: Record<string, string> = {
                  overdueInvoices: "Overdue invoice alerts",
                  revenueAlerts: "Revenue target alerts",
                  budgetWarnings: "Budget warning alerts",
                  weeklyDigest: "Weekly digest email",
                  monthlyReport: "Monthly report summary",
                }

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm font-medium">
                      {label[key]}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          [key]: !notifications[key],
                        })
                      }
                      className={`relative h-5 w-9 rounded-full transition-colors ${
                        notifications[key]
                          ? "bg-primary"
                          : "bg-muted"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-background shadow transition-transform ${
                          notifications[key]
                            ? "translate-x-4"
                            : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave}>
          {saved ? "Saved!" : "Save Settings"}
        </Button>

        {saved && (
          <span className="text-sm text-muted-foreground">
            Settings updated successfully.
          </span>
        )}
      </div>
    </>
  )
}