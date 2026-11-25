import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Network, ArrowUpRight } from "lucide-react"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { getUnifiedComplaints, subscribeToDataChanges } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

export function RecentComplaintsTable({ limit = 5, complaints: externalComplaints = null }) {
  const { t, tCategory, tWard } = useLanguage()
  const [internalComplaints, setInternalComplaints] = useState(() => getUnifiedComplaints())

  useEffect(() => {
    if (externalComplaints !== null) return

    const unsubscribe = subscribeToDataChanges(() => {
      setInternalComplaints(getUnifiedComplaints())
    })
    return unsubscribe
  }, [externalComplaints])

  const sourceComplaints = externalComplaints !== null ? externalComplaints : internalComplaints
  const displayComplaints = limit ? sourceComplaints.slice(0, limit) : sourceComplaints

  return (
    <div className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-[#1A1A1A] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#080808]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[#F8FAFC] tracking-tight">
              {t("recentTable.title", "Recent Citizen Complaints")}
            </h2>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30 font-mono">
              {t("recentTable.liveFeed", "Simulated Store")}
            </span>
          </div>
          <p className="text-xs text-[#A1A1AA] mt-0.5">
            {t(
              "recentTable.subtitle",
              "Authoritative municipal complaints synchronized across Citizen, Officer, and Admin operations."
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={
            <Link
              to="/complaints"
              className="text-xs font-medium text-[#F8FAFC] hover:text-[#14B8A6] bg-[#111111] hover:bg-[#181818] border-[#222222] gap-1.5 inline-flex items-center rounded-lg transition-colors cursor-pointer"
            >
              <span>{t("recentTable.viewAll", "View All Complaints")}</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#060606]">
            <TableRow className="border-b border-[#1A1A1A] hover:bg-transparent">
              <TableHead className="w-28 text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colTicketId", "Ticket ID")}
              </TableHead>
              <TableHead className="min-w-60 text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colTitleSector", "Title & Sector")}
              </TableHead>
              <TableHead className="text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colWard", "Ward")}
              </TableHead>
              <TableHead className="text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colSeverity", "Severity")}
              </TableHead>
              <TableHead className="text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colStatus", "Status")}
              </TableHead>
              <TableHead className="text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colRipple", "Ripple Cascade")}
              </TableHead>
              <TableHead className="text-right text-[10px] font-semibold text-[#71717A] uppercase tracking-wider py-3">
                {t("recentTable.colReported", "Reported")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayComplaints.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-xs text-[#71717A]">
                  {t("complaintsPage.noComplaintsMatch", "No citizen complaints matching current criteria.")}
                </TableCell>
              </TableRow>
            ) : (
              displayComplaints.map((item) => (
                <TableRow
                  key={item.id}
                  className="hover:bg-[#121212] transition-colors border-b border-[#141414] last:border-0"
                >
                  {/* ID */}
                  <TableCell className="font-mono text-xs font-semibold text-[#A1A1AA] py-3">
                    {item.id}
                  </TableCell>

                  {/* Title & Category */}
                  <TableCell className="py-3">
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-[#F8FAFC] line-clamp-1">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-[#14B8A6] font-medium mt-0.5">
                        {tCategory(item.category)}
                      </span>
                    </div>
                  </TableCell>

                  {/* Ward */}
                  <TableCell className="text-xs text-[#A1A1AA] whitespace-nowrap py-3">
                    {tWard(item.ward)}
                  </TableCell>

                  {/* Severity */}
                  <TableCell className="py-3">
                    <StatusBadge status={item.severity} />
                  </TableCell>

                  {/* Status */}
                  <TableCell className="py-3">
                    <StatusBadge status={item.status} />
                  </TableCell>

                  {/* Ripple Factor */}
                  <TableCell className="py-3">
                    {item.rippleCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2DD4BF] bg-[#0D2926] px-2 py-0.5 rounded-full border border-[#0D9488]/30 font-mono">
                        <Network className="size-3" />
                        {item.rippleCount} {t("recentTable.cascades", "Cascades")}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#52525B] font-mono">
                        {t("recentTable.isolated", "Isolated")}
                      </span>
                    )}
                  </TableCell>

                  {/* Time */}
                  <TableCell className="text-right text-xs text-[#71717A] font-mono whitespace-nowrap py-3">
                    {item.reportedTime}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
