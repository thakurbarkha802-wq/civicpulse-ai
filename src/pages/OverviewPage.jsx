import { Calendar, MapPin, ShieldCheck } from "lucide-react"
import { KpiCards } from "@/components/dashboard/KpiCards"
import { CivicRipplePanel } from "@/components/dashboard/CivicRipplePanel"
import { RecentComplaintsTable } from "@/components/dashboard/RecentComplaintsTable"
import { CivicActivityFeed } from "@/components/dashboard/CivicActivityFeed"
import { useLanguage } from "@/context/LanguageContext"

export function OverviewPage() {
  const { t, isHindi } = useLanguage()
  const currentDate = new Date().toLocaleDateString(isHindi ? "hi-IN" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Context Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0A0A0A]/90 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-[#1C1C1C] shadow-xs">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 text-[10px] font-semibold uppercase tracking-wider">
              <ShieldCheck className="size-3" />
              <span>{t("brand.activeCommand", "Municipal Command Active")}</span>
            </span>
            <span className="text-[10px] font-medium text-[#71717A] bg-[#121212] border border-[#1F1F1F] px-2 py-0.5 rounded-md font-mono">
              {t("brand.mockBadge", "Mock Simulation Data")}
            </span>
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-[#F8FAFC] tracking-tight">
            {t("routes.overviewTitle", "Civic Operations Command")}
          </h1>
          <p className="text-xs md:text-sm text-[#A1A1AA] max-w-2xl leading-relaxed">
            {t(
              "brand.tagline",
              "From individual citizen grievances to coordinated municipal interventions. Monitoring 12 city wards with predictive ripple analysis."
            )}
          </p>
        </div>

        {/* Operational Status Badges */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] border border-[#1F1F1F] text-xs font-medium text-[#A1A1AA]">
            <Calendar className="size-3.5 text-[#71717A]" />
            <span>{currentDate}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D2926]/60 border border-[#0D9488]/25 text-xs font-medium text-[#2DD4BF]">
            <MapPin className="size-3.5 text-[#14B8A6]" />
            <span>{t("brand.metroWards", "Metro Central • 12 Wards")}</span>
          </div>
        </div>
      </div>

      {/* 4 Core KPI Cards */}
      <section aria-label="Key Performance Indicators">
        <KpiCards />
      </section>

      {/* Featured Civic Ripple Preview Panel */}
      <section aria-label="Civic Ripple Engine Preview">
        <CivicRipplePanel />
      </section>

      {/* Bottom Split Layout: Complaints Feed + Live Municipal Audit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <RecentComplaintsTable limit={5} />
        </div>
        <div className="lg:col-span-1">
          <CivicActivityFeed />
        </div>
      </div>
    </div>
  )
}
