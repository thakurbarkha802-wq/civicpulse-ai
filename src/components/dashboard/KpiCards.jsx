import { useState, useEffect } from "react"
import { FileText, Clock, Activity, CheckCircle2, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { getUnifiedKpiStats, subscribeToDataChanges } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

const ICON_MAP = {
  FileText: FileText,
  Clock: Clock,
  Activity: Activity,
  CheckCircle2: CheckCircle2,
}

const ACCENT_STYLES = {
  teal: {
    bg: "bg-[#0D2926]/70",
    text: "text-[#2DD4BF]",
    border: "group-hover:border-[#0D9488]/30",
  },
  amber: {
    bg: "bg-[#251A0A]/70",
    text: "text-[#FBBF24]",
    border: "group-hover:border-[#F59E0B]/30",
  },
  navy: {
    bg: "bg-[#0E2316]/70",
    text: "text-[#4ADE80]",
    border: "group-hover:border-[#22C55E]/30",
  },
}

export function KpiCards() {
  const { t } = useLanguage()
  const [kpis, setKpis] = useState(() => getUnifiedKpiStats())

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => {
      setKpis(getUnifiedKpiStats())
    })
    return unsubscribe
  }, [])

  const getLocalizedKpi = (kpi) => {
    switch (kpi.id) {
      case "total":
        return {
          title: t("kpiCards.totalTitle", kpi.title),
          subtext: t("kpiCards.totalSubtext", kpi.subtext),
          change: `${kpi.value} ${t("kpiCards.totalChange", "active")}`,
          period: t("kpiCards.periodLiveStore", kpi.period),
        }
      case "pending":
        return {
          title: t("kpiCards.pendingTitle", kpi.title),
          subtext: t("kpiCards.pendingSubtext", kpi.subtext),
          change:
            kpi.value === "0"
              ? t("kpiCards.pendingZero", "0 pending")
              : `${kpi.value} ${t("kpiCards.pendingChange", "active")}`,
          period: t("kpiCards.periodLiveStore", kpi.period),
        }
      case "in_progress":
        return {
          title: t("kpiCards.inProgressTitle", kpi.title),
          subtext: t("kpiCards.inProgressSubtext", kpi.subtext),
          change: `${kpi.value} ${t("kpiCards.inProgressChange", "active")}`,
          period: t("kpiCards.periodDispatched", kpi.period),
        }
      case "resolved": {
        const match = (kpi.subtext || "").match(/([\d.]+)%/)
        const rate = match ? match[1] : "0.0"
        return {
          title: t("kpiCards.resolvedTitle", kpi.title),
          subtext: t("kpiCards.resolvedSubtext", kpi.subtext).replace("{rate}", rate),
          change: `${kpi.value} ${t("kpiCards.resolvedChange", "resolved")}`,
          period: t("kpiCards.periodLiveStore", kpi.period),
        }
      }
      default:
        return {
          title: kpi.title,
          subtext: kpi.subtext,
          change: kpi.change,
          period: kpi.period,
        }
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
      {kpis.map((kpi) => {
        const localized = getLocalizedKpi(kpi)
        const Icon = ICON_MAP[kpi.icon] || FileText
        const accent = ACCENT_STYLES[kpi.accentColor] || ACCENT_STYLES.teal
        const isPositive = kpi.changeType === "positive"
        const isNegative = kpi.changeType === "negative"

        return (
          <Card
            key={kpi.id}
            className={`group bg-[#0A0A0A] border border-[#1C1C1C] shadow-xs hover:border-[#282828] transition-all duration-150 flex flex-col justify-between h-full rounded-xl ${accent.border}`}
          >
            <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full space-y-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider line-clamp-1"
                    title={localized.title}
                  >
                    {localized.title}
                  </span>
                  <span
                    className={`p-2 rounded-lg shrink-0 ${accent.bg} ${accent.text} transition-colors border border-transparent group-hover:border-current/20`}
                  >
                    <Icon className="size-4" />
                  </span>
                </div>

                <div className="flex items-baseline gap-2.5 mt-2">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] font-mono">
                    {kpi.value}
                  </span>
                  <div
                    className={`inline-flex items-center text-xs font-semibold gap-1 ${
                      isPositive
                        ? "text-emerald-400"
                        : isNegative
                        ? "text-rose-400"
                        : "text-[#A1A1AA]"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="size-3.5" />
                    ) : isNegative ? (
                      <TrendingDown className="size-3.5" />
                    ) : null}
                    <span>{localized.change}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#171717] flex flex-col justify-between text-[11px] text-[#A1A1AA] gap-2 min-h-[3rem]">
                <span
                  className="line-clamp-2 text-[11.5px] leading-snug text-[#A1A1AA]"
                  title={localized.subtext}
                >
                  {localized.subtext}
                </span>
                <span className="self-start shrink-0 text-[#71717A] font-mono text-[10px] uppercase bg-[#121212] border border-[#1F1F1F] px-1.5 py-0.5 rounded">
                  {localized.period}
                </span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
