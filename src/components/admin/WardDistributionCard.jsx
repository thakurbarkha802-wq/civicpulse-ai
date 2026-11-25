import { useMemo } from "react"
import { MapPin, AlertTriangle } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { CITIZEN_WARDS } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

export function WardDistributionCard({ complaints = [] }) {
  const { t, tWard } = useLanguage()

  const wardStats = useMemo(() => {
    return CITIZEN_WARDS.map((ward) => {
      const wardComplaints = complaints.filter((c) => c.ward === ward)
      const total = wardComplaints.length
      const critical = wardComplaints.filter(
        (c) => c.priority === "Critical" && c.status !== "Resolved"
      ).length
      const unresolved = wardComplaints.filter(
        (c) => c.status !== "Resolved"
      ).length

      return { ward, total, critical, unresolved }
    }).filter((w) => w.total > 0)
  }, [complaints])

  const maxTotal = Math.max(...wardStats.map((w) => w.total), 1)

  return (
    <Card className="bg-[#101010] border border-[#222222] shadow-xs">
      <CardHeader className="p-4 sm:p-5 border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#171717] border border-[#292929] text-white">
              <MapPin className="size-4 text-[#F59E0B]" />
            </span>
            <div>
              <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                {t("admin.kpiTotalSub", "Ward-Level Complaint Distribution")}
              </CardTitle>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                {t("admin.headerDesc", "Geographic spread of active and historical grievances across municipal wards.")}
              </p>
            </div>
          </div>
          <span className="text-[11px] text-[#71717A] font-mono">
            {wardStats.length} {t("brand.metroWards", "Wards Active")}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5 space-y-2.5">
        {wardStats.length > 0 ? (
          wardStats.map((ws) => (
            <div
              key={ws.ward}
              className="flex items-center gap-3 group"
            >
              {/* Ward label */}
              <div className="w-48 shrink-0 text-xs font-medium text-[#F8FAFC] truncate">
                {tWard(ws.ward)}
              </div>

              {/* Bar */}
              <div className="flex-1 relative">
                <div className="h-6 bg-[#171717] border border-[#222222] rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-[#0D2926] rounded-lg flex items-center px-2 transition-all"
                    style={{
                      width: `${Math.max(15, (ws.total / maxTotal) * 100)}%`,
                    }}
                  >
                    <div
                      className="h-full bg-[#0D9488] rounded-lg absolute left-0 top-0 opacity-80"
                      style={{
                        width: `${Math.max(5, (ws.unresolved / maxTotal) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Counts */}
              <div className="flex items-center gap-2 shrink-0 w-28 justify-end">
                <span className="text-xs font-mono font-bold text-[#F8FAFC]">
                  {ws.total} {t("admin.kpiTotal", "total")}
                </span>
                {ws.critical > 0 && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#EF4444] bg-[#2A1215] border border-[#EF4444]/30 px-1.5 py-0.5 rounded">
                    <AlertTriangle className="size-2.5" />
                    {ws.critical}
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-sm text-[#71717A]">
            {t("common.noRecordsFound", "No complaints currently registered across municipal wards.")}
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center gap-4 pt-3 border-t border-[#222222] text-[10px] text-[#71717A]">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded bg-[#0D9488]" />
            {t("admin.kpiUnresolved", "Unresolved")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded bg-[#0D2926]" />
            {t("admin.kpiTotal", "Total Logged")}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

