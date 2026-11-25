import { useMemo } from "react"
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Clock,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { CITIZEN_CATEGORIES, CITIZEN_STATUSES, CITIZEN_WARDS } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

function BarRow({ label, value, maxValue, color = "bg-[#0D9488]" }) {
  const pct = maxValue > 0 ? Math.max(4, (value / maxValue) * 100) : 0
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-36 shrink-0 text-[11px] text-[#A1A1AA] font-medium truncate">
        {label}
      </span>
      <div className="flex-1 h-5 bg-[#171717] border border-[#222222] rounded overflow-hidden">
        <div
          className={`h-full ${color} rounded flex items-center justify-end px-1.5 transition-all`}
          style={{ width: `${pct}%` }}
        >
          <span className="text-[9px] font-bold text-white">{value}</span>
        </div>
      </div>
    </div>
  )
}

export function AdminAnalyticsPanel({ complaints = [] }) {
  const { t, tStatus, tCategory, tWard } = useLanguage()

  const analytics = useMemo(() => {
    // Department workload
    const byCategory = CITIZEN_CATEGORIES.map((cat) => ({
      category: cat,
      label: tCategory(cat),
      total: complaints.filter((c) => c.category === cat).length,
      unresolved: complaints.filter((c) => c.category === cat && c.status !== "Resolved").length,
    }))

    // Status breakdown
    const byStatus = CITIZEN_STATUSES.map((st) => ({
      status: st,
      label: tStatus(st),
      count: complaints.filter((c) => c.status === st).length,
    }))

    // Ward distribution (top 6 active wards)
    const byWard = CITIZEN_WARDS.map((ward) => ({
      ward: ward.split("•")[0].trim(),
      label: tWard(ward),
      count: complaints.filter((c) => c.ward === ward).length,
    }))
      .filter((w) => w.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)

    // Resolution performance
    const resolved = complaints.filter((c) => c.status === "Resolved")
    const evidenceVerified = resolved.filter(
      (c) => c.resolutionEvidence?.verified || c.resolutionEvidence?.adminCertified
    )
    const avgTimelineSteps =
      resolved.length > 0
        ? (resolved.reduce((sum, c) => sum + (c.timeline?.length || 0), 0) / resolved.length).toFixed(1)
        : "0"

    return {
      byCategory,
      byStatus,
      byWard,
      resolutionStats: {
        totalResolved: resolved.length,
        evidenceVerified: evidenceVerified.length,
        avgSteps: avgTimelineSteps,
        resolutionRate: complaints.length > 0 ? ((resolved.length / complaints.length) * 100).toFixed(0) : "0",
      },
    }
  }, [complaints, tCategory, tStatus, tWard])

  const maxCat = Math.max(...analytics.byCategory.map((c) => c.total), 1)
  const maxStatus = Math.max(...analytics.byStatus.map((s) => s.count), 1)
  const maxWard = Math.max(...analytics.byWard.map((w) => w.count), 1)

  const statusColors = {
    Submitted: "bg-[#F59E0B]",
    "Under Review": "bg-[#0D9488]",
    "In Progress": "bg-[#14B8A6]",
    Resolved: "bg-[#22C55E]",
  }

  return (
    <div className="space-y-4">
      {/* Simulation disclaimer */}
      <div className="p-2.5 rounded-lg bg-[#251A0A] border border-[#F59E0B]/30 text-[11px] text-[#F59E0B] flex items-center gap-2">
        <BarChart3 className="size-3.5 shrink-0" />
        <span>
          <strong>{t("admin.analyticsSimulationTitle", "Analytics Simulation:")}</strong>{" "}
          {t("admin.analyticsSimulationDisclaimer", "All metrics shown are derived from the client-side demonstration complaint dataset. They do not represent live production telemetry.")}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Department Workload */}
        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 border-b border-[#222222]">
            <CardTitle className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-2">
              <TrendingUp className="size-3.5 text-[#14B8A6]" />
              {t("admin.deptWorkloadTitle", "Department-wise Complaint Workload")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {analytics.byCategory.map((cat) => (
              <BarRow
                key={cat.category}
                label={cat.label}
                value={cat.total}
                maxValue={maxCat}
                color="bg-[#0D9488]"
              />
            ))}
          </CardContent>
        </Card>

        {/* Status Breakdown */}
        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 border-b border-[#222222]">
            <CardTitle className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-2">
              <PieChart className="size-3.5 text-[#14B8A6]" />
              {t("admin.statusBreakdownTitle", "Complaint Status Breakdown")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {analytics.byStatus.map((st) => (
              <BarRow
                key={st.status}
                label={st.label}
                value={st.count}
                maxValue={maxStatus}
                color={statusColors[st.status] || "bg-[#171717]"}
              />
            ))}
          </CardContent>
        </Card>

        {/* Ward Distribution (Top Active) */}
        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 border-b border-[#222222]">
            <CardTitle className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-2">
              <BarChart3 className="size-3.5 text-[#F59E0B]" />
              {t("admin.topWardsTitle", "Top Active Wards (by Complaint Volume)")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            {analytics.byWard.length > 0 ? (
              analytics.byWard.map((w) => (
                <BarRow
                  key={w.ward}
                  label={w.label}
                  value={w.count}
                  maxValue={maxWard}
                  color="bg-[#F59E0B]"
                />
              ))
            ) : (
              <p className="text-xs text-[#71717A] text-center py-4">No ward data available.</p>
            )}
          </CardContent>
        </Card>

        {/* Resolution Performance */}
        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 border-b border-[#222222]">
            <CardTitle className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Clock className="size-3.5 text-[#22C55E]" />
              {t("admin.resolutionPerfTitle", "Resolution Performance & Audit Metrics")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-lg bg-[#141414] border border-[#222222]">
                <div className="text-2xl font-bold text-[#F8FAFC]">
                  {analytics.resolutionStats.resolutionRate}%
                </div>
                <div className="text-[10px] text-[#A1A1AA] font-medium mt-0.5">
                  {t("admin.overallResolutionRate", "Overall Resolution Rate")}
                </div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#141414] border border-[#222222]">
                <div className="text-2xl font-bold text-[#22C55E]">
                  {analytics.resolutionStats.evidenceVerified}
                </div>
                <div className="text-[10px] text-[#A1A1AA] font-medium mt-0.5">
                  {t("admin.evidenceVerifiedResolutions", "Evidence-Verified")}
                </div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#141414] border border-[#222222]">
                <div className="text-2xl font-bold text-[#14B8A6]">
                  {analytics.resolutionStats.totalResolved}
                </div>
                <div className="text-[10px] text-[#A1A1AA] font-medium mt-0.5">
                  {t("admin.totalGrievancesLogged", "Total Grievances Logged")}
                </div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#141414] border border-[#222222]">
                <div className="text-2xl font-bold text-[#F59E0B]">
                  {analytics.resolutionStats.avgSteps}
                </div>
                <div className="text-[10px] text-[#A1A1AA] font-medium mt-0.5">
                  {t("admin.avgTimelineSteps", "Avg Timeline Steps")}
                </div>
              </div>
            </div>
            <p className="text-[10px] text-[#71717A] text-center mt-3 italic">
              {t("admin.analyticsSimulationDisclaimer", "Metrics computed from demonstration complaint dataset")}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
