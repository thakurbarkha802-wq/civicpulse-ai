import { useState, useEffect } from "react"
import {
  Activity,
  Bot,
  Truck,
  CheckCircle2,
  GitBranch,
  Wrench,
  Clock,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MOCK_ACTIVITIES } from "@/data/mockData"
import { getUnifiedActivityFeed, subscribeToDataChanges } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

const TYPE_ICONS = {
  ai: {
    icon: Bot,
    bg: "bg-[#0D2926]/70",
    text: "text-[#14B8A6]",
    border: "border-[#0D9488]/25",
  },
  dispatch: {
    icon: Truck,
    bg: "bg-[#141414]",
    text: "text-[#F8FAFC]",
    border: "border-[#222222]",
  },
  reroute: {
    icon: GitBranch,
    bg: "bg-[#251A0A]/70",
    text: "text-[#F59E0B]",
    border: "border-[#F59E0B]/25",
  },
  resolve: {
    icon: CheckCircle2,
    bg: "bg-[#0E2316]/70",
    text: "text-emerald-400",
    border: "border-emerald-500/25",
  },
  maintenance: {
    icon: Wrench,
    bg: "bg-[#171717]",
    text: "text-[#A1A1AA]",
    border: "border-[#262626]",
  },
}

export function CivicActivityFeed() {
  const { t } = useLanguage()
  const [feed, setFeed] = useState(() => getUnifiedActivityFeed(MOCK_ACTIVITIES))

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => {
      setFeed(getUnifiedActivityFeed(MOCK_ACTIVITIES))
    })
    return unsubscribe
  }, [])

  // Prioritize real municipal activity records; backfill with simulation baseline only if fewer than 5
  const combinedActivities = [
    ...feed.realActivities,
    ...(feed.realActivities.length < 5
      ? feed.simulatedActivities.slice(0, 5 - feed.realActivities.length)
      : []),
  ]

  return (
    <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
      <CardHeader className="p-4 sm:p-5 border-b border-[#1A1A1A] pb-4 bg-[#080808]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              <Activity className="size-3.5" />
            </span>
            <CardTitle className="text-base font-semibold text-[#F8FAFC] tracking-tight">
              {t("activityFeed.title", "Municipal Activity Stream")}
            </CardTitle>
          </div>
          <span className="text-[11px] font-medium text-[#71717A] flex items-center gap-1 font-mono">
            <Clock className="size-3 text-[#14B8A6]" />
            <span>{t("activityFeed.auditLog", "Audit Log")}</span>
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5 space-y-3 bg-[#0A0A0A] flex-1">
        {combinedActivities.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#71717A]">
            {t("activityFeed.empty", "No recent activity recorded.")}
          </div>
        ) : (
          combinedActivities.map((act) => {
            const typeStyle = TYPE_ICONS[act.type] || TYPE_ICONS.ai
            const Icon = typeStyle.icon

            return (
              <div
                key={act.id}
                className={`group flex items-start gap-3 p-3 rounded-xl transition-colors border ${
                  act.isSimulation
                    ? "bg-[#0D0D0D] border-[#1C1C1C] hover:border-[#282828]"
                    : "bg-[#0A1615] border-[#0D9488]/30 hover:border-[#0D9488]/45"
                }`}
              >
                <div
                  className={`size-7 rounded-lg shrink-0 flex items-center justify-center border ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border}`}
                >
                  <Icon className="size-3.5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F8FAFC] truncate">
                      {act.actor}
                    </span>
                    <span className="text-[10px] font-mono text-[#71717A] shrink-0">
                      {act.time}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] mt-0.5 leading-snug">
                    {act.action}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#222222] px-2 py-0.5 rounded-md">
                      {act.department}
                    </span>
                    {act.isSimulation ? (
                      <span className="text-[9px] font-mono font-medium text-[#71717A] bg-[#141414] border border-[#222222] px-1.5 py-0.5 rounded">
                        {t("activityFeed.simulation", "Simulation")}
                      </span>
                    ) : (
                      <span className="text-[9px] font-semibold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/35 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <span className="size-1 rounded-full bg-[#14B8A6]" />
                        <span>{t("activityFeed.auditVerified", "Audit Verified")}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
