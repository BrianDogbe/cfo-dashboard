import {
  BarChart3,
  FileText,
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Settings,
  TrendingUp,
  Wallet,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

type NavigationItem = {
  title: string
  icon: typeof LayoutDashboard
}

const navigation: NavigationItem[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
  },
  {
    title: "Revenue",
    icon: TrendingUp,
  },
  {
    title: "Expenses",
    icon: Receipt,
  },
  {
    title: "Cash Flow",
    icon: Wallet,
  },
  {
    title: "Budget",
    icon: PiggyBank,
  },
  {
    title: "Reports",
    icon: FileText,
  },
  {
    title: "Settings",
    icon: Settings,
  },
]

export function AppSidebar({
  activeItem,
  onNavigate,
}: {
  activeItem: string
  onNavigate: (title: string) => void
}) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-background shadow-sm">
            CF
          </div>

          <div>
            <h2 className="font-semibold">CFO Command</h2>
            <p className="text-xs text-muted-foreground">
              Financial Intelligence
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={activeItem === item.title}
                    tooltip={item.title}
                    onClick={() => onNavigate(item.title)}
                    className="data-[active=true]:font-semibold"
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Quick Access</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeItem === "Analytics"}
                  tooltip="Analytics"
                  onClick={() => onNavigate("Analytics")}
                  className="data-[active=true]:font-semibold"
                >
                  <BarChart3 />
                  <span>Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-lg border bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">
            Financial Health
          </p>

          <div className="mt-1 flex items-center justify-between">
            <span className="text-sm font-medium">Excellent</span>
            <span className="text-sm font-semibold text-emerald-500">
              92%
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}