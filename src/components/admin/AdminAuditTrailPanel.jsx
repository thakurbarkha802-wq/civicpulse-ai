import {
  History,
  ArrowRightLeft,
  ShieldCheck,
  Eye,
  Search,
  Inbox,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/context/LanguageContext"

function getActionIcon(action) {
  if (action.includes("REASSIGNMENT")) return <ArrowRightLeft className="size-3.5 text-[#F59E0B]" />
  if (action.includes("CERTIFICATION")) return <ShieldCheck className="size-3.5 text-[#22C55E]" />
  if (action.includes("REJECTED") || action.includes("RE-INSPECTION")) return <Eye className="size-3.5 text-[#EF4444]" />
  if (action.includes("Relationship")) return <Search className="size-3.5 text-[#14B8A6]" />
  return <History className="size-3.5 text-[#71717A]" />
}

export function AdminAuditTrailPanel({ auditLogs = [] }) {
  const { t } = useLanguage()

  const getActionBadge = (action) => {
    if (action.includes("REASSIGNMENT")) {
      return { label: t("admin.actionBadgeReassignment", "Reassignment"), className: "bg-[#251A0A] text-[#F59E0B] border-[#F59E0B]/30" }
    }
    if (action.includes("CERTIFICATION")) {
      return { label: t("admin.actionBadgeCertification", "Certification"), className: "bg-[#0F291E] text-[#22C55E] border-[#22C55E]/30" }
    }
    if (action.includes("REJECTED") || action.includes("RE-INSPECTION")) {
      return { label: t("admin.actionBadgeReinspection", "Re-inspection"), className: "bg-[#2A1215] text-[#EF4444] border-[#EF4444]/30" }
    }
    if (action.includes("Relationship")) {
      return { label: t("admin.actionBadgeAiReview", "AI Review"), className: "bg-[#0D2926] text-[#14B8A6] border-[#0D9488]/30" }
    }
    return { label: t("admin.actionBadgeAction", "Action"), className: "bg-[#171717] text-[#A1A1AA] border-[#292929]" }
  }

  return (
    <Card className="bg-[#101010] border border-[#222222] shadow-xs">
      <CardHeader className="p-4 sm:p-5 border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#171717] border border-[#292929] text-white">
              <History className="size-4 text-[#F59E0B]" />
            </span>
            <div>
              <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                {t("admin.auditTrailTitle", "Administrative Governance Audit Trail")}
              </CardTitle>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                {t("admin.auditTrailSubtitle", "Chronological record of all administrative actions — reassignments, certifications, and officer verifications.")}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-[#71717A]">
            {auditLogs.length} {t("admin.entriesCount", "Entries")}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5">
        {auditLogs.length > 0 ? (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {auditLogs.map((log) => {
              const badge = getActionBadge(log.action)
              return (
                <div
                  key={log.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-[#141414] border border-[#222222] hover:border-[#292929] transition-colors"
                >
                  {/* Timeline dot + icon */}
                  <div className="mt-0.5 shrink-0">
                    {getActionIcon(log.action)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#F8FAFC]">
                        {log.action}
                      </span>
                      <span className="font-mono text-[10px] text-[#14B8A6] bg-[#171717] px-1.5 py-0.5 rounded border border-[#292929]">
                        {log.complaintId}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-[9px] font-semibold px-1.5 py-0 rounded-full border ${badge.className}`}
                      >
                        {badge.label}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-[#A1A1AA] leading-relaxed line-clamp-2">
                      {log.details}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] text-[#71717A]">
                      <span>{t("admin.byOfficer", "By:")} <span className="font-medium text-[#F8FAFC]">{log.officer}</span></span>
                      <span className="font-mono">{log.timestamp}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-10">
            <Inbox className="size-8 mx-auto text-[#71717A] mb-2" />
            <h4 className="text-xs font-semibold text-[#F8FAFC]">
              {t("admin.noAuditActions", "No Administrative Actions Logged")}
            </h4>
            <p className="text-[11px] text-[#71717A] mt-0.5">
              {t("admin.noAuditActionsDesc", "Reassignment, certification, and officer verification actions will appear here as they occur.")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
