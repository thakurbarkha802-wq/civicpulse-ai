import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  FileText,
  Network,
  BarChart3,
  Building2,
  Settings,
  Radio,
  UserCheck,
  ShieldAlert,
  Landmark,
} from "lucide-react"
import { CivicLogo } from "./CivicLogo"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

const NAV_ITEMS_DEF = [
  {
    to: "/",
    key: "nav.overview",
    fallback: "Overview",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    to: "/complaints",
    key: "nav.complaints",
    fallback: "Complaints",
    icon: FileText,
    badge: "128",
    badgeColor: "amber",
  },
  {
    to: "/ripple-explorer",
    key: "nav.rippleExplorer",
    fallback: "Civic Ripple Explorer",
    icon: Network,
    badge: "Live",
    badgeColor: "teal",
    highlight: true,
  },
  {
    to: "/analytics",
    key: "nav.analytics",
    fallback: "Analytics",
    icon: BarChart3,
    badge: null,
  },
  {
    to: "/departments",
    key: "nav.departments",
    fallback: "Departments",
    icon: Building2,
    badge: "8 Active",
    badgeColor: "slate",
  },
  {
    to: "/admin",
    key: "nav.adminCommand",
    fallback: "Admin Command",
    icon: Landmark,
    badge: "Gov",
    badgeColor: "amber",
    roles: ["admin"],
  },
  {
    to: "/officer",
    key: "nav.officerQueue",
    fallback: "Officer Queue",
    icon: ShieldAlert,
    badge: "Triage",
    badgeColor: "amber",
    roles: ["officer", "admin"],
  },
  {
    to: "/citizen",
    key: "nav.citizenPortal",
    fallback: "Citizen Portal",
    icon: UserCheck,
    badge: "Public",
    badgeColor: "teal",
    roles: ["citizen", "officer", "admin"],
  },
  {
    to: "/settings",
    key: "nav.settings",
    fallback: "Settings",
    icon: Settings,
    badge: null,
  },
]

export function Sidebar({ onNavigate, className = "" }) {
  const { t } = useLanguage()
  const { user } = useAuth()

  const visibleNavItems = NAV_ITEMS_DEF.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  )

  return (
    <aside
      className={`w-72 bg-[#080808] text-[#A1A1AA] flex flex-col h-full border-r border-[#222222] select-none ${className}`}
    >
      {/* Brand Header */}
      <div className="p-5 border-b border-[#222222] bg-[#050505]">
        <CivicLogo showTagline={true} />
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#222222_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#222222] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
          {t("nav.coreOperations", "Core Operations")}
        </div>

        {visibleNavItems.map((item) => {
          const Icon = item.icon
          const label = t(item.key, item.fallback)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              end={item.to === "/"}
              className={({ isActive }) =>
                `group flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#141414] text-[#F8FAFC] shadow-2xs border border-[#0D9488]/40 border-l-2 border-l-[#14B8A6]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#101010]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-1.5">
                    <span
                      className={`p-1.5 rounded-md transition-colors shrink-0 ${
                        isActive
                          ? "text-[#14B8A6] bg-[#0D2926]"
                          : "text-[#71717A] group-hover:text-[#A1A1AA]"
                      }`}
                    >
                      <Icon className="size-4 shrink-0" />
                    </span>
                    <span
                      className="truncate text-xs sm:text-[13px] font-medium leading-normal tracking-normal"
                      title={label}
                    >
                      {label}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.badge && (
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          item.badgeColor === "amber"
                            ? "bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/30"
                            : item.badgeColor === "teal"
                            ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/40 animate-pulse"
                            : "bg-[#1C1C1C] text-[#A1A1AA] border-[#292929]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="size-1.5 rounded-full bg-[#14B8A6] shadow-xs shadow-[#14B8A6]" />
                    )}
                  </div>
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom Civic Intelligence Indicator Card */}
      <div className="p-3 border-t border-[#222222] bg-[#050505]">
        <div className="rounded-xl bg-[#101010] border border-[#222222] p-3 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-[#F8FAFC] font-medium">
              <Radio className="size-3.5 text-[#14B8A6] animate-pulse" />
              {t("sidebar.pulseEngine", "Pulse Engine")}
            </span>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              {t("sidebar.engineActive", "v4.2 Active")}
            </span>
          </div>
          <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
            {t("sidebar.engineDesc", "Real-time multi-agency clustering across 12 municipal wards.")}
          </p>
          <div className="mt-2.5 pt-2 border-t border-[#222222] flex items-center justify-between text-[11px] text-[#71717A]">
            <span>{t("sidebar.clusterSla", "Cluster SLA:")}</span>
            <span className="text-[#F8FAFC] font-mono font-medium">{t("sidebar.uptime", "99.4% uptime")}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
