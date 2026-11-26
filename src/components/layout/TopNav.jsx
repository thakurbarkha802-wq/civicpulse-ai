import { useState } from "react"
import { useLocation, useNavigate, Link } from "react-router-dom"
import {
  Search,
  Bell,
  Menu,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  User,
  Sliders,
  LogOut,
  UserCheck,
  LayoutDashboard,
  ShieldAlert,
  Landmark,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { Sidebar } from "./Sidebar"
import { LanguageSelector } from "./LanguageSelector"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"
import { MOCK_NOTIFICATIONS } from "@/data/mockData"

export function TopNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { user, logout, isDemoMode, switchDemoRole } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const getRouteInfo = (pathname) => {
    switch (pathname) {
      case "/":
        return {
          title: t("routes.overviewTitle", "Executive Overview"),
          breadcrumb: t("routes.overviewBreadcrumb", "Municipal Command / Overview"),
        }
      case "/complaints":
        return {
          title: t("routes.complaintsTitle", "Complaints Registry"),
          breadcrumb: t("routes.complaintsBreadcrumb", "Municipal Command / Complaints"),
        }
      case "/ripple-explorer":
        return {
          title: t("routes.rippleTitle", "Civic Ripple Explorer"),
          breadcrumb: t("routes.rippleBreadcrumb", "AI Intelligence / Cascade Analysis"),
        }
      case "/analytics":
        return {
          title: t("routes.analyticsTitle", "Civic Analytics & Trends"),
          breadcrumb: t("routes.analyticsBreadcrumb", "Intelligence / Analytics"),
        }
      case "/departments":
        return {
          title: t("routes.departmentsTitle", "Department Coordination"),
          breadcrumb: t("routes.departmentsBreadcrumb", "Administration / Departments"),
        }
      case "/settings":
        return {
          title: t("routes.settingsTitle", "System Configuration"),
          breadcrumb: t("routes.settingsBreadcrumb", "Administration / Settings"),
        }
      case "/citizen":
        return {
          title: t("routes.citizenTitle", "Citizen Engagement Portal"),
          breadcrumb: t("routes.citizenBreadcrumb", "Civic Community / Citizen Portal"),
        }
      case "/officer":
        return {
          title: t("routes.officerTitle", "Officer Command Centre"),
          breadcrumb: t("routes.officerBreadcrumb", "Municipal Operations / Officer Triage Queue"),
        }
      case "/admin":
        return {
          title: t("routes.adminTitle", "Admin Command Centre"),
          breadcrumb: t("routes.adminBreadcrumb", "Municipal Administration / Governance & Coordination"),
        }
      default:
        return {
          title: t("brand.name", "CivicPulse AI"),
          breadcrumb: t("brand.tagline", "Municipal Operations"),
        }
    }
  }

  const routeInfo = getRouteInfo(location.pathname)
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => n.unread).length

  return (
    <header className="h-16 border-b border-[#1C1C1C] bg-[#050505]/85 backdrop-blur-md sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between gap-3 sm:gap-4 select-none transition-colors">
      {/* Left: Mobile trigger & Breadcrumbs / Title */}
      <div className="flex items-center gap-3 min-w-0 max-w-[38%] sm:max-w-[45%] md:max-w-[50%]">
        {/* Mobile Hamburger Sheet */}
        <div className="md:hidden shrink-0">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-lg text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#121212] border border-transparent hover:border-[#222222] transition-colors cursor-pointer"
                aria-label="Open Navigation Menu"
              >
                <Menu className="size-5" />
              </Button>
            } />
            <SheetContent side="left" className="p-0 w-72 sm:w-80 bg-[#070707] border-r border-[#1C1C1C]">
              <Sidebar onNavigate={() => setMobileOpen(false)} className="w-full" />
            </SheetContent>
          </Sheet>
        </div>

        {/* Dynamic Breadcrumbs & Section Title */}
        <div className="flex flex-col min-w-0">
          <span className="text-[11px] font-medium text-[#71717A] tracking-normal truncate">
            {routeInfo.breadcrumb}
          </span>
          <h1 className="text-sm sm:text-base font-semibold text-[#F8FAFC] tracking-tight truncate leading-tight">
            {routeInfo.title}
          </h1>
        </div>
      </div>

      {/* Right: Search, Language Switcher, Role Pills, Notifications, User Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
        {/* Global Search Bar */}
        <div className="relative hidden xl:block w-48 2xl:w-60 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A] pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("nav.searchPlaceholder", "Search tickets, wards, ripples...")}
            className="h-9 pl-9 pr-12 text-xs bg-[#0C0C0C] border-[#1F1F1F] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg focus-visible:ring-1 focus-visible:ring-[#0D9488] focus-visible:border-[#0D9488] transition-colors"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-[#71717A] bg-[#141414] border border-[#222222] rounded pointer-events-none">
            Ctrl+K
          </kbd>
        </div>

        {/* Visible Language Selector */}
        <LanguageSelector />

        {/* Demo Mode Persona Switcher (Hidden in normal authenticated mode; shown only when isDemoMode is active) */}
        {isDemoMode && (
          <div className="flex items-center gap-1.5 p-1 bg-[#0C0C0C] rounded-lg border border-[#F59E0B]/20">
            <span className="text-[10px] font-semibold text-[#F59E0B] px-1.5 py-0.5 rounded bg-[#1F1608] border border-[#F59E0B]/25 flex items-center gap-1">
              <Sparkles className="size-3 text-[#F59E0B]" />
              <span className="hidden sm:inline">{t("auth.demoModeActive", "Demo Mode")}</span>
              <span className="sm:hidden">DEMO</span>
            </span>
            <div className="hidden md:flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => {
                  const target = switchDemoRole("citizen")
                  navigate(target)
                }}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  user?.role === "citizen"
                    ? "bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#F8FAFC] hover:bg-[#141414]"
                }`}
                title="Switch persona to Citizen (Sarah Jenkins)"
              >
                Citizen
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = switchDemoRole("officer")
                  navigate(target)
                }}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  user?.role === "officer"
                    ? "bg-[#241707] text-[#FBBF24] border border-[#F59E0B]/30 shadow-xs"
                    : "text-[#71717A] hover:text-[#F8FAFC] hover:bg-[#141414]"
                }`}
                title="Switch persona to Officer (Officer Elena Ramos)"
              >
                Officer
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = switchDemoRole("admin")
                  navigate(target)
                }}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  user?.role === "admin"
                    ? "bg-[#141414] text-[#F8FAFC] border border-[#2A2A2A] shadow-xs"
                    : "text-[#71717A] hover:text-[#F8FAFC] hover:bg-[#141414]"
                }`}
                title="Switch persona to Admin (Dr. Maya Chen)"
              >
                Admin
              </button>
            </div>
          </div>
        )}

        <div className="h-5 w-px bg-[#1C1C1C] hidden sm:block shrink-0" />

        {/* Notifications Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger render={
            <Button
              variant="ghost"
              size="icon"
              className="relative size-9 rounded-lg text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#121212] border border-transparent hover:border-[#1F1F1F] transition-colors shrink-0 cursor-pointer"
              aria-label="Municipal Notifications"
            >
              <Bell className="size-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 size-2 bg-[#F59E0B] rounded-full ring-2 ring-[#050505]" />
              )}
            </Button>
          } />
          <DropdownMenuContent align="end" className="w-80 p-0 shadow-2xl border border-[#222222] bg-[#0A0A0A]/95 backdrop-blur-md text-[#F8FAFC] rounded-xl overflow-hidden">
            <div className="p-3 border-b border-[#1A1A1A] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#F8FAFC]">
                {t("nav.civicAlerts", "Civic Alerts")}
              </span>
              <span className="text-[10px] font-medium bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 px-1.5 py-0.5 rounded-full">
                {unreadCount} {t("nav.unread", "unread")}
              </span>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-[#171717]">
              {MOCK_NOTIFICATIONS.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 text-xs hover:bg-[#121212] transition-colors flex items-start gap-2.5 ${
                    notif.unread ? "bg-[#0D2926]/15" : ""
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {notif.type === "critical" && (
                      <AlertTriangle className="size-3.5 text-[#EF4444]" />
                    )}
                    {notif.type === "success" && (
                      <CheckCircle2 className="size-3.5 text-[#22C55E]" />
                    )}
                    {notif.type === "info" && (
                      <Info className="size-3.5 text-[#14B8A6]" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#F8FAFC] font-medium line-clamp-1">{notif.title}</p>
                    <p className="text-[11px] text-[#71717A] mt-0.5">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Identity Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger render={
            <Button
              variant="ghost"
              className="flex items-center gap-2 pl-1.5 pr-2 py-1.5 h-auto rounded-lg hover:bg-[#121212] border border-transparent hover:border-[#1F1F1F] transition-colors shrink-0 cursor-pointer"
            >
              <Avatar className="size-8 rounded-lg border border-[#0D9488]/30 bg-[#0D2926] shrink-0">
                <AvatarFallback className="rounded-lg bg-[#0D2926] text-[#14B8A6] font-semibold text-xs">
                  {user?.initials || (user?.name ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "CP")}
                </AvatarFallback>
              </Avatar>
              <div className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-xs font-semibold text-[#F8FAFC] whitespace-nowrap">
                  {user?.name || (isDemoMode ? "Civic Operator" : "Authenticated User")}
                </span>
                <span className="text-[10px] text-[#71717A] whitespace-nowrap">
                  {user?.designation || (user?.role ? `${user.role.toUpperCase()} Portal` : "Unclassified Access")}
                </span>
              </div>
            </Button>
          } />
          <DropdownMenuContent align="end" className="w-64 p-1.5 shadow-2xl border border-[#222222] bg-[#0A0A0A]/95 backdrop-blur-md text-[#F8FAFC] rounded-xl">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal p-2">
                <div className="flex flex-col space-y-1">
                  {isDemoMode && (
                    <div className="mb-1.5 px-2 py-1 rounded bg-[#1F1608] border border-[#F59E0B]/30 text-[10px] font-semibold text-[#FBBF24] flex items-center gap-1.5 leading-snug">
                      <Sparkles className="size-3 text-[#F59E0B] shrink-0" />
                      <span>{t("auth.demoSessionLabel", "Demonstration Session (Simulated Identity)")}</span>
                    </div>
                  )}
                  <p className="text-xs font-semibold text-[#F8FAFC]">{user?.name || (isDemoMode ? "Civic Operator" : "Authenticated User")}</p>
                  <p className="text-[11px] text-[#71717A]">{user?.email || "session@civicpulse.org"}</p>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#14B8A6] font-medium mt-1">
                    <ShieldCheck className="size-3" />
                    {isDemoMode
                      ? `DEMO ${user?.role ? user.role.toUpperCase() : "PERSONA"}`
                      : user?.role
                      ? user.role.toUpperCase()
                      : "UNCLASSIFIED"}
                    {user?.ward || user?.department ? ` • ${user?.ward || user?.department}` : ""}
                  </span>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-[#1C1C1C]" />
            <DropdownMenuItem className="text-xs text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#141414] cursor-pointer rounded-lg">
              <User className="size-3.5 mr-2 text-[#71717A]" />
              <span>{t("nav.municipalProfile", "Municipal Profile")}</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#141414] cursor-pointer rounded-lg">
              <Sliders className="size-3.5 mr-2 text-[#71717A]" />
              <span>{t("nav.dispatchParameters", "Dispatch Parameters")}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-[#1C1C1C]" />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-xs text-[#EF4444] hover:bg-[#EF4444]/10 cursor-pointer rounded-lg"
            >
              <LogOut className="size-3.5 mr-2" />
              <span>{t("nav.signOut", "Sign out")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

