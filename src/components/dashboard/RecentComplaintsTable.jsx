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
    <div className="bg-[#0A0A0A] border border-[#222222] rounded-xl shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0A0A0A]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[#F8FAFC] tracking-tight">
              {t("recentTable.title", "Recent Citizen Complaints")}
            </h2>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
              {t("recentTable.liveFeed", "Live Feed")}
            </span>
          </div>
          <p className="text-xs text-[#A1A1AA] mt-0.5">
            {t("recentTable.subtitle", "Authoritative municipal complaints synchronized across Citizen, Officer, and Admin operations.")}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={
            <Link
              to="/complaints"
              className="text-xs font-medium text-[#F8FAFC] hover:text-[#14B8A6] bg-[#121212] hover:bg-[#1A1A1A] border-[#222222] gap-1.5 inline-flex items-center rounded-lg"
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
            <TableRow className="border-b border-[#222222] hover:bg-transparent">
              <TableHead className="w-28 text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colTicketId", "Ticket ID")}
              </TableHead>
              <TableHead className="min-w-60 text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colTitleSector", "Title & Sector")}
              </TableHead>
              <TableHead className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colWard", "Ward")}
              </TableHead>
              <TableHead className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colSeverity", "Severity")}
              </TableHead>
              <TableHead className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colStatus", "Status")}
              </TableHead>
              <TableHead className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
                {t("recentTable.colRipple", "Ripple Cascade")}
              </TableHead>
              <TableHead className="text-right text-[11px] font-semibold text-[#71717A] uppercase tracking-wider">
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
                  className="hover:bg-[#171717]/80 transition-colors border-b border-[#222222] last:border-0"
                >
                  {/* ID */}
                  <TableCell className="font-mono text-xs font-medium text-[#A1A1AA]">
                    {item.id}
                  </TableCell>

                  {/* Title & Category */}
                  <TableCell>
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
                  <TableCell className="text-xs text-[#A1A1AA] whitespace-nowrap">
                    {tWard(item.ward)}
                  </TableCell>

                  {/* Severity */}
                  <TableCell>
                    <StatusBadge status={item.severity} />
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>

                  {/* Ripple Factor */}
                  <TableCell>
                    {item.rippleCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2DD4BF] bg-[#0D2926] px-2 py-0.5 rounded-full border border-[#0D9488]/40">
                        <Network className="size-3" />
                        {item.rippleCount} {t("recentTable.cascades", "Cascades")}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#71717A]">
                        {t("recentTable.isolated", "Isolated")}
                      </span>
                    )}
                  </TableCell>

                  {/* Time */}
                  <TableCell className="text-right text-xs text-[#71717A] whitespace-nowrap">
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
