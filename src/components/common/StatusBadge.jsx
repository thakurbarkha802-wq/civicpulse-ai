import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/context/LanguageContext"

const STATUS_CONFIGS = {
  // Complaint statuses
  Submitted: {
    className: "bg-[#1C1C1C] text-[#FBBF24] border-[#F59E0B]/30 hover:bg-[#252525]",
    dotClass: "bg-[#F59E0B]",
  },
  "Under Review": {
    className: "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/40 hover:bg-[#113834]",
    dotClass: "bg-[#14B8A6]",
  },
  "In Progress": {
    className: "bg-[#171717] text-[#F8FAFC] border-[#0D9488]/50 hover:bg-[#222222]",
    dotClass: "bg-[#14B8A6] animate-pulse",
  },
  Pending: {
    className: "bg-[#1C1C1C] text-[#FBBF24] border-[#F59E0B]/30 hover:bg-[#252525]",
    dotClass: "bg-[#F59E0B]",
  },
  Resolved: {
    className: "bg-[#0D2926] text-[#4ADE80] border-[#22C55E]/30 hover:bg-[#113834]",
    dotClass: "bg-[#22C55E]",
  },
  Escalated: {
    className: "bg-[#200F0F] text-[#F87171] border-[#EF4444]/40 hover:bg-[#2D1414]",
    dotClass: "bg-[#EF4444] animate-pulse",
  },
  Reassigned: {
    className: "bg-[#1E1428] text-[#C084FC] border-[#A855F7]/30 hover:bg-[#2A1B38]",
    dotClass: "bg-[#A855F7]",
  },
  "Admin Certified": {
    className: "bg-[#0D2926] text-[#34D399] border-[#10B981]/40 hover:bg-[#113834]",
    dotClass: "bg-[#10B981]",
  },

  // Severity ratings
  Critical: {
    className: "bg-[#200F0F] text-[#F87171] border-[#EF4444]/40 hover:bg-[#2D1414]",
    dotClass: "bg-[#EF4444] animate-pulse",
  },
  High: {
    className: "bg-[#1C1C1C] text-[#FBBF24] border-[#F59E0B]/40 hover:bg-[#252525]",
    dotClass: "bg-[#F59E0B]",
  },
  Medium: {
    className: "bg-[#171717] text-[#38BDF8] border-[#38BDF8]/30 hover:bg-[#222222]",
    dotClass: "bg-[#38BDF8]",
  },
  Low: {
    className: "bg-[#171717] text-[#A1A1AA] border-[#292929] hover:bg-[#222222]",
    dotClass: "bg-[#71717A]",
  },
}

export function StatusBadge({ status, className = "" }) {
  const { tStatus, tPriority } = useLanguage()

  const config = STATUS_CONFIGS[status] || {
    className: "bg-[#171717] text-[#A1A1AA] border-[#292929]",
    dotClass: "bg-[#71717A]",
  }

  // Determine localized label (checks status or severity dictionary)
  const isSeverity = status === "Critical" || status === "High" || status === "Medium" || status === "Low"
  const localizedLabel = isSeverity ? tPriority(status) : tStatus(status)

  return (
    <Badge
      variant="outline"
      className={`inline-flex items-center gap-1.5 font-medium border text-xs px-2.5 py-0.5 rounded-full transition-colors ${config.className} ${className}`}
    >
      <span className={`size-1.5 rounded-full shrink-0 ${config.dotClass}`} />
      <span>{localizedLabel || status}</span>
    </Badge>
  )
}
