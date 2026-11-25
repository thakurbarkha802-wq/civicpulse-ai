import { useState } from "react"
import {
  ArrowRightLeft,
  Building2,
  UserCheck,
  FileWarning,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "@/components/common/StatusBadge"
import {
  MUNICIPAL_DEPARTMENTS,
  MUNICIPAL_OFFICERS,
  adminReassignComplaint,
} from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

function ReassignmentContent({ complaint, onReassigned }) {
  const { t, tDepartment, tCategory } = useLanguage()
  const [selectedDepartment, setSelectedDepartment] = useState(
    complaint.assignedDepartment || ""
  )
  const [selectedOfficer, setSelectedOfficer] = useState("")
  const [reason, setReason] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = () => {
    if (!selectedDepartment.trim()) {
      setError(t("admin.selectTargetDept", "A target department must be selected."))
      return
    }
    if (!reason.trim() || reason.trim().length < 10) {
      setError(t("admin.justificationPlaceholder", "A justification reason of at least 10 characters is required for administrative reassignment."))
      return
    }
    if (selectedDepartment === complaint.assignedDepartment && !selectedOfficer) {
      setError(t("admin.reassignModalDesc", "No change detected. Select a different department or assign an officer."))
      return
    }

    setError("")
    const result = adminReassignComplaint(complaint.id, {
      newDepartment: selectedDepartment,
      newOfficer: selectedOfficer || null,
      reason: reason.trim(),
      adminName: "Dr. Maya Chen",
    })

    if (result) {
      setSubmitted(true)
      onReassigned(result)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 space-y-4">
        <div className="p-3 rounded-full bg-[#0F291E] text-[#22C55E]">
          <CheckCircle2 className="size-8" />
        </div>
        <h3 className="text-base font-bold text-[#F8FAFC]">
          {t("admin.reassignSuccessTitle", "Reassignment Confirmed")}
        </h3>
        <p className="text-xs text-[#A1A1AA] text-center max-w-sm">
          {t("admin.reassignSuccessDesc", "Ticket reassigned and logged in the municipal audit trail.")}
        </p>
        <DialogClose render={
          <Button size="sm" className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs mt-2">
            {t("common.close", "Close")}
          </Button>
        } />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Complaint Summary */}
      <div className="p-3 rounded-lg bg-[#141414] border border-[#222222] space-y-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold text-[#14B8A6] bg-[#171717] px-2 py-0.5 rounded border border-[#292929]">
            {complaint.id}
          </span>
          <StatusBadge status={complaint.status} />
          <StatusBadge status={complaint.priority || "Medium"} />
        </div>
        <h4 className="text-xs font-semibold text-[#F8FAFC]">{complaint.title}</h4>
        <p className="text-[11px] text-[#A1A1AA]">
          {t("admin.currentDept", "Currently assigned:")} <span className="font-medium text-[#F8FAFC]">{complaint.assignedDepartment ? tDepartment(complaint.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")}</span>
        </p>
      </div>

      {/* Department Selection */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
          <Building2 className="size-3.5 text-[#14B8A6]" />
          {t("admin.targetDept", "Assign to Department *")}
        </Label>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="w-full h-9 px-3 rounded-lg border border-[#292929] bg-[#171717] text-xs text-[#F8FAFC] focus:ring-1 focus:ring-[#0D9488] focus:outline-none"
        >
          <option value="" className="bg-[#171717] text-[#F8FAFC]">{t("admin.selectTargetDept", "— Select a department —")}</option>
          {MUNICIPAL_DEPARTMENTS.map((dept) => (
            <option key={dept.id} value={dept.name} className="bg-[#171717] text-[#F8FAFC]">
              {tDepartment(dept.name)} ({tCategory(dept.category)})
            </option>
          ))}
        </select>
      </div>

      {/* Officer Assignment */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
          <UserCheck className="size-3.5 text-[#14B8A6]" />
          {t("admin.assignOfficer", "Responsible Officer (optional)")}
        </Label>
        <select
          value={selectedOfficer}
          onChange={(e) => setSelectedOfficer(e.target.value)}
          className="w-full h-9 px-3 rounded-lg border border-[#292929] bg-[#171717] text-xs text-[#F8FAFC] focus:ring-1 focus:ring-[#0D9488] focus:outline-none"
        >
          <option value="" className="bg-[#171717] text-[#F8FAFC]">{t("admin.selectOfficer", "— Auto-assign by department —")}</option>
          {MUNICIPAL_OFFICERS.map((off) => (
            <option key={off.id} value={off.name} className="bg-[#171717] text-[#F8FAFC]">
              {off.name} • {off.role} ({tDepartment(off.department)})
            </option>
          ))}
        </select>
      </div>

      <Separator className="bg-[#222222]" />

      {/* Justification Reason */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
          <FileWarning className="size-3.5 text-[#F59E0B]" />
          {t("admin.justificationReason", "Reassignment Justification *")}
        </Label>
        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={t("admin.justificationPlaceholder", "Provide the administrative reason for this reassignment (minimum 10 characters)...")}
          rows={3}
          className="text-xs bg-[#171717] border-[#292929] text-[#F8FAFC] placeholder:text-[#71717A] focus-visible:ring-[#0D9488] resize-none"
        />
        <p className="text-[10px] text-[#71717A]">
          {t("common.adminAuditedSession", "This justification is permanently recorded in the governance audit trail.")}
        </p>
      </div>

      {/* Assignment History */}
      {complaint.assignmentHistory && complaint.assignmentHistory.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-[#F8FAFC]">{t("admin.tabAudit", "Previous Reassignment History")}</h4>
          <div className="space-y-1.5 max-h-28 overflow-y-auto">
            {complaint.assignmentHistory.map((entry, idx) => (
              <div
                key={idx}
                className="p-2 rounded bg-[#171717] border border-[#292929] text-[11px] text-[#A1A1AA]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#F8FAFC]">
                    {tDepartment(entry.fromDepartment)} → {tDepartment(entry.toDepartment)}
                  </span>
                  <span className="text-[10px] text-[#71717A] font-mono">{entry.timestamp}</span>
                </div>
                <p className="mt-0.5 text-[#A1A1AA]">Reason: {entry.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#2A1215] border border-[#EF4444]/30 text-xs text-[#EF4444]">
          <AlertTriangle className="size-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Submit */}
      <div className="flex items-center justify-end gap-2 pt-2">
        <DialogClose render={
          <Button variant="outline" size="sm" className="text-xs border-[#292929] bg-[#171717] text-[#F8FAFC] hover:bg-[#1C1C1C]">
            {t("common.cancel", "Cancel")}
          </Button>
        } />
        <Button
          size="sm"
          onClick={handleSubmit}
          className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs gap-1.5"
        >
          <ArrowRightLeft className="size-3.5" />
          {t("admin.btnExecuteReassignment", "Confirm Reassignment")}
        </Button>
      </div>
    </div>
  )
}

export function ComplaintReassignmentModal({
  complaint,
  open,
  onOpenChange,
  onReassigned,
}) {
  const { t } = useLanguage()
  if (!complaint) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto bg-[#101010] border border-[#222222] shadow-xl rounded-2xl p-6">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#171717] border border-[#292929] text-white">
              <ArrowRightLeft className="size-4 text-[#F59E0B]" />
            </span>
            <div>
              <DialogTitle className="text-base font-bold text-[#F8FAFC]">
                {t("admin.reassignModalTitle", "Administrative Complaint Reassignment")}
              </DialogTitle>
              <DialogDescription className="text-[11px] text-[#A1A1AA]">
                {t("admin.reassignModalDesc", "Reassign this complaint to a different department or responsible officer.")}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <ReassignmentContent
          complaint={complaint}
          onReassigned={onReassigned}
        />
      </DialogContent>
    </Dialog>
  )
}

