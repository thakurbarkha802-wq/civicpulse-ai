/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { Search, Plus, FileDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecentComplaintsTable } from "@/components/dashboard/RecentComplaintsTable"
import { getUnifiedComplaints, subscribeToDataChanges } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

/**
 * Escapes a string field for standard RFC 4180 CSV output.
 */
function escapeCsvValue(val) {
  if (val === null || val === undefined) return '""'
  const str = String(val)
  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return `"${str}"`
}

export function exportComplaintsToCsv(complaints, filename = "civicpulse-complaints.csv") {
  if (!complaints || complaints.length === 0) {
    alert("No complaints available to export.")
    return
  }

  const headers = [
    "Ticket ID",
    "Title",
    "Category",
    "Ward",
    "Location Address",
    "Severity / Priority",
    "Status",
    "Assigned Department",
    "Ripple Count",
    "Reported Date",
    "Description",
  ]

  const rows = complaints.map((c) => [
    escapeCsvValue(c.id),
    escapeCsvValue(c.title),
    escapeCsvValue(c.category),
    escapeCsvValue(c.ward),
    escapeCsvValue(c.locationAddress || ""),
    escapeCsvValue(c.severity),
    escapeCsvValue(c.status),
    escapeCsvValue(c.assignedTo),
    escapeCsvValue(c.rippleCount),
    escapeCsvValue(c.reportedTime),
    escapeCsvValue(c.description || ""),
  ])

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function ComplaintsPage() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [complaints, setComplaints] = useState(() => getUnifiedComplaints())
  const [filterTab, setFilterTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => {
      setComplaints(getUnifiedComplaints())
    })
    return unsubscribe
  }, [])

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      if (filterTab === "pending") {
        if (item.status !== "Submitted" && item.status !== "Under Review") return false
      } else if (filterTab === "in_progress") {
        if (item.status !== "In Progress") return false
      } else if (filterTab === "resolved") {
        if (item.status !== "Resolved") return false
      }

      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim()
        const matchId = (item.id || "").toLowerCase().includes(query)
        const matchTitle = (item.title || "").toLowerCase().includes(query)
        const matchCategory = (item.category || "").toLowerCase().includes(query)
        const matchWard = (item.ward || "").toLowerCase().includes(query)
        const matchDept = (item.assignedTo || "").toLowerCase().includes(query)
        const matchLoc = (item.locationAddress || "").toLowerCase().includes(query)

        if (!matchId && !matchTitle && !matchCategory && !matchWard && !matchDept && !matchLoc) {
          return false
        }
      }

      return true
    })
  }, [complaints, filterTab, searchTerm])

  const handleExportCsv = () => {
    exportComplaintsToCsv(filteredComplaints, `civicpulse-tickets-${filterTab}-${Date.now()}.csv`)
  }

  const handleLogComplaint = () => {
    navigate("/citizen")
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] p-5 sm:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
              {t("complaintsPage.badgeRegistry", "Ticket Registry")}
            </span>
            <span className="text-[10px] font-semibold text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/40 px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-[#14B8A6] animate-pulse" />
              {t("complaintsPage.badgeLiveStore", "Live Central Store")}
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#F8FAFC] tracking-tight mt-1">
            {t("complaintsPage.title", "Citizen Grievances & Work Orders")}
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-2xl leading-relaxed">
            {t("complaintsPage.description", "Browse, filter, and track civic complaint tickets across all 12 municipal wards.")}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="text-xs font-medium gap-1.5 bg-[#101010] hover:bg-[#171717] text-[#F8FAFC] border-[#292929] cursor-pointer px-3.5 py-1.5 rounded-lg"
          >
            <FileDown className="size-3.5" />
            <span>{t("complaintsPage.btnExportCsv", "Export CSV")}</span>
          </Button>
          <Button
            size="sm"
            onClick={handleLogComplaint}
            className="text-xs font-medium gap-1.5 bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer shadow-xs px-3.5 py-1.5 rounded-lg"
          >
            <Plus className="size-3.5" />
            <span>{t("complaintsPage.btnLogComplaint", "Log Complaint")}</span>
          </Button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#101010] p-3 rounded-xl border border-[#222222] shadow-xs">
        <Tabs value={filterTab} onValueChange={setFilterTab} className="w-full sm:w-auto">
          <TabsList className="bg-[#171717] border border-[#292929] p-0.5">
            <TabsTrigger value="all" className="text-xs text-[#A1A1AA] data-[state=active]:bg-[#242424] data-[state=active]:text-[#F8FAFC]">
              {t("complaintsPage.tabAll", "All Tickets")} ({complaints.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className="text-xs text-[#A1A1AA] data-[state=active]:bg-[#242424] data-[state=active]:text-[#F8FAFC]">
              {t("complaintsPage.tabPending", "Pending")} ({complaints.filter((c) => c.status === "Submitted" || c.status === "Under Review").length})
            </TabsTrigger>
            <TabsTrigger value="in_progress" className="text-xs text-[#A1A1AA] data-[state=active]:bg-[#242424] data-[state=active]:text-[#F8FAFC]">
              {t("complaintsPage.tabInProgress", "In Progress")} ({complaints.filter((c) => c.status === "In Progress").length})
            </TabsTrigger>
            <TabsTrigger value="resolved" className="text-xs text-[#A1A1AA] data-[state=active]:bg-[#242424] data-[state=active]:text-[#F8FAFC]">
              {t("complaintsPage.tabResolved", "Resolved")} ({complaints.filter((c) => c.status === "Resolved").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#71717A]" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("complaintsPage.searchPlaceholder", "Filter by keyword, ID...")}
            className="h-8 pl-8 text-xs bg-[#171717] border-[#292929] text-[#F8FAFC] placeholder:text-[#71717A] rounded-lg focus-visible:ring-1 focus-visible:ring-[#0D9488]"
          />
        </div>
      </div>

      {/* Complaints Table wired with filtered data */}
      <RecentComplaintsTable complaints={filteredComplaints} limit={null} />
    </div>
  )
}
