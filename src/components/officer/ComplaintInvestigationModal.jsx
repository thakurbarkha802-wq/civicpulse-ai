import { useState } from "react"
import {
  MapPin,
  Building2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  User,
  Plus,
  CheckCircle2,
  Save,
  Truck,
  Image as ImageIcon,
  MessageSquare,
  AlertCircle,
  X,
  Sparkles,
  Network,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { CivicRippleWorkspace } from "./CivicRippleWorkspace"
import { AiAnalysisPanel } from "./AiAnalysisPanel"
import {
  CITIZEN_STATUSES,
  CITIZEN_SEVERITIES,
  updateComplaint,
  updateAiRelationship,
} from "@/data/citizenData"
import { complaintService } from "@/services/complaintService"
import { useLanguage } from "@/context/LanguageContext"
import { useAuth } from "@/context/AuthContext"

const DEPARTMENTS = [
  "Department of Roads & Structural Maintenance",
  "Water Works & Hydrology Board",
  "Municipal Electrical Grid Authority",
  "Sanitation & Waste Management",
  "Public Works & Flood Mitigation",
  "Municipal Public Safety & Traffic Bureau",
]

function InvestigationContent({ complaint, onOpenChange, onUpdated, initialTab = "ai" }) {
  const { t, tStatus, tPriority, tCategory, tWard, tDepartment } = useLanguage()
  const { user } = useAuth()
  const [rightTab, setRightTab] = useState(initialTab || "ai")
  const [status, setStatus] = useState(complaint.status)
  const [assignedDepartment, setAssignedDepartment] = useState(
    complaint.assignedDepartment || DEPARTMENTS[0]
  )
  const [priority, setPriority] = useState(complaint.priority || "Medium")
  const [fieldInspectionRequired, setFieldInspectionRequired] = useState(
    complaint.fieldInspectionRequired || false
  )
  const [newNote, setNewNote] = useState("")
  const [resolutionInspector, setResolutionInspector] = useState(
    complaint.resolutionEvidence?.verifiedBy || "Senior Inspector Marcus Vance"
  )
  const [resolutionNotes, setResolutionNotes] = useState(
    complaint.resolutionEvidence?.evidenceNotes || ""
  )
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const handleRelationshipReviewed = (complaintId, relatedId, newStatus, note) => {
    const updated = updateAiRelationship(complaintId, relatedId, newStatus, note)
    if (onUpdated && updated) {
      onUpdated(updated)
    }
  }

  const handleSaveInvestigation = (e) => {
    e.preventDefault()
    setErrorMsg("")

    // Security & Access Control: Admin has read-only preview; officer mutations are restricted to Officer accounts
    if (user?.role?.toLowerCase() === "admin") {
      setErrorMsg("Administrative Oversight Mode: Admin accounts have read-only preview access to the Officer Queue and cannot execute triage mutations.")
      return
    }

    // Strict Governance Check: Do not mark resolved without resolution evidence
    if (status === "Resolved") {
      if (!resolutionNotes.trim() || !resolutionInspector.trim()) {
        setErrorMsg(
          t(
            "officer.errGovernanceResolution",
            "Governance Policy Violation: In accordance with CivicPulse governance, complaints cannot be marked as physically resolved without recorded physical inspection notes and inspector of record."
          )
        )
        return
      }
    }

    const updates = {
      status,
      assignedDepartment,
      priority,
      fieldInspectionRequired,
      officerName: user?.name || "Officer Elena Ramos",
    }

    if (newNote.trim()) {
      updates.newOfficerNote = newNote.trim()
    }

    if (status === "Resolved") {
      updates.resolutionEvidence = {
        verified: true,
        verifiedBy: resolutionInspector.trim(),
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        evidenceNotes: resolutionNotes.trim(),
        evidencePhoto: complaint.photoUrl || null,
      }
    }

    const officerAction = {
      action: `Investigation Updated: Status → ${status}`,
      details: `Department: ${assignedDepartment}, Field Inspection: ${fieldInspectionRequired ? "YES" : "NO"}. Note: ${newNote || "Routine update."}`,
    }

    // Call backend PATCH /api/officer/complaints/{id}
    complaintService.updateOfficerComplaint(complaint.id, {
      status,
      assigned_department_id: assignedDepartment,
      note: newNote.trim() || undefined,
    }).catch((err) => console.warn("Backend update failed, local store retained:", err.message))

    const updated = updateComplaint(complaint.id, updates, officerAction)

    setSuccessMsg(t("officer.successSaved", "Investigation updates saved to municipal log."))
    setNewNote("")
    setTimeout(() => setSuccessMsg(""), 3500)

    // Synchronize local form fields immediately with the saved record
    if (updated) {
      setStatus(updated.status)
      setAssignedDepartment(updated.assignedDepartment || DEPARTMENTS[0])
      setPriority(updated.priority || "Medium")
      setFieldInspectionRequired(Boolean(updated.fieldInspectionRequired))
      if (updated.resolutionEvidence) {
        setResolutionInspector(
          updated.resolutionEvidence.verifiedBy || "Senior Inspector Marcus Vance"
        )
        setResolutionNotes(updated.resolutionEvidence.evidenceNotes || "")
      }
    }

    if (onUpdated && updated) {
      onUpdated(updated)
    }
  }

  return (
    <DialogContent className="w-[95vw] sm:w-[92vw] lg:w-[90vw] max-w-[1200px] max-h-[94vh] sm:max-h-[90vh] flex flex-col p-0 overflow-hidden bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-2xl">
      {/* Pinned Top Header */}
      <div className="shrink-0 bg-[#080808] text-white p-4 sm:p-5 md:p-6 border-b border-[#1A1A1A] relative pr-12">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#2DD4BF] bg-[#0D2926] px-2.5 py-0.5 rounded-md border border-[#0D9488]/30">
              {complaint.id}
            </span>
            <span className="text-xs text-[#71717A] font-mono">
              {t("citizen.submittedDateLabel", "Logged:")} {complaint.submittedDate}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => setRightTab("ai")}
              className={`h-7 text-xs px-2.5 rounded-lg gap-1.5 font-medium transition-all cursor-pointer border ${
                rightTab === "ai"
                  ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/50 shadow-xs"
                  : "bg-[#141414] hover:bg-[#1C1C1C] text-[#A1A1AA] hover:text-[#F8FAFC] border-[#222222]"
              }`}
            >
              <Sparkles className="size-3 text-[#2DD4BF]" />
              <span>{t("officer.btnAnalyseComplaint", "Analyse")}</span>
            </Button>
            <span className="text-xs text-[#A1A1AA] font-mono">
              {t("officer.colSeverity", "Severity")}: {tPriority(complaint.priority)}
            </span>
            <StatusBadge status={complaint.status} />
          </div>
        </div>

        <DialogTitle className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#F8FAFC] leading-snug">
          {complaint.title}
        </DialogTitle>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-xs text-[#A1A1AA]">
          <span className="text-[#2DD4BF] font-semibold">{tCategory(complaint.category)}</span>
          <span>•</span>
          <span className="flex items-center gap-1 font-mono">
            <MapPin className="size-3.5 text-[#71717A] shrink-0" />
            <span className="text-[#F8FAFC]">{complaint.locationAddress} ({tWard(complaint.ward)})</span>
          </span>
        </div>
      </div>

      {/* Scrollable Body Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 md:p-6 min-w-0 bg-[#0A0A0A]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start min-w-0">
          
          {/* LEFT COLUMN: Complaint Details, Citizen Evidence & Dispatch Controls */}
          <div className="lg:col-span-6 space-y-5 min-w-0">
            {/* Citizen Statement & Photographic Upload Card */}
            <div className="rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-4 space-y-3.5 shadow-2xs min-w-0">
              <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2">
                <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
                  <User className="size-3.5 text-[#2DD4BF]" />
                  {t("officer.triageContext", "Citizen Statement & Triage Context")}
                </h4>
                <span className="text-[10px] text-[#71717A] font-mono">
                  {tWard(complaint.ward)}
                </span>
              </div>

              {/* Specific Location Landmark */}
              <div className="rounded-lg bg-[#111111] border border-[#222222] p-2.5 text-xs text-[#A1A1AA] flex items-start gap-2">
                <MapPin className="size-3.5 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="font-semibold text-[#F8FAFC] block">{t("citizen.reportedLandmark", "Reported Landmark:")}</span>
                  <span className="text-[#A1A1AA] break-words">{complaint.locationAddress}</span>
                </div>
              </div>

              {/* Citizen Statement Text */}
              <div>
                <p className="text-xs text-[#A1A1AA] bg-[#111111] border border-[#222222] rounded-lg p-3 leading-relaxed break-words">
                  {complaint.description}
                </p>
              </div>

              {/* Citizen Photographic Evidence */}
              <div>
                <h5 className="text-[11px] font-semibold text-[#F8FAFC] mb-1.5 flex items-center gap-1">
                  <ImageIcon className="size-3.5 text-[#71717A]" />
                  {t("citizen.attachedPhoto", "Citizen Photographic Upload")}
                </h5>
                {complaint.photoUrl ? (
                  <div className="rounded-lg overflow-hidden border border-[#222222] max-h-48 sm:max-h-56 bg-[#111111] flex items-center justify-center">
                    <img
                      src={complaint.photoUrl}
                      alt="Citizen uploaded fault"
                      className="w-full h-48 sm:h-56 object-cover"
                    />
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-[#222222] h-24 flex items-center justify-center text-[11px] text-[#71717A]">
                    {t("citizen.fieldPhotoHelp", "No photographic upload provided")}
                  </div>
                )}
              </div>
            </div>

            {/* Officer Investigation Controls Form */}
            <form onSubmit={handleSaveInvestigation} className="space-y-4 rounded-xl border border-[#1C1C1C] bg-[#0C0C0C] p-4 sm:p-5 shadow-2xs min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#1A1A1A] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                    <ShieldCheck className="size-3.5" />
                  </span>
                  <h4 className="text-xs font-bold text-[#F8FAFC] uppercase tracking-wider">
                    {t("officer.actionDispatchParams", "Officer Action & Dispatch Parameters")}
                  </h4>
                </div>
                <span className="text-[11px] font-medium text-[#71717A] font-mono">
                  {t("officer.actingAsPrefix", "Acting as:")} {user?.name || "Officer Elena Ramos"}
                </span>
              </div>

              {errorMsg && (
                <div className="rounded-lg bg-[#200F0F] border border-[#EF4444]/30 p-3 flex items-start gap-2 text-xs text-[#F87171] leading-snug">
                  <AlertCircle className="size-4 text-[#F87171] shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="rounded-lg bg-[#0E2316] border border-emerald-500/30 p-3 flex items-center gap-2 text-xs text-emerald-400">
                  <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 min-w-0">
                {/* Status Update */}
                <div className="space-y-1 min-w-0">
                  <label className="text-[11px] font-semibold text-[#F8FAFC] block">
                    {t("officer.labelUpdateStatus", "Update Status:")}
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full h-8.5 px-2.5 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                  >
                    {CITIZEN_STATUSES.map((st) => (
                      <option key={st} value={st} className="bg-[#111111] text-[#F8FAFC]">
                        {tStatus(st)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Department Recommendation */}
                <div className="space-y-1 min-w-0">
                  <label className="text-[11px] font-semibold text-[#F8FAFC] block truncate">
                    {t("officer.labelAssignedDept", "Assigned Dept:")}
                  </label>
                  <select
                    value={assignedDepartment}
                    onChange={(e) => setAssignedDepartment(e.target.value)}
                    className="w-full h-8.5 px-2 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488] truncate"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept} className="bg-[#111111] text-[#F8FAFC]">
                        {tDepartment(dept)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority Rating */}
                <div className="space-y-1 min-w-0">
                  <label className="text-[11px] font-semibold text-[#F8FAFC] block">
                    {t("officer.labelPriorityRating", "Priority Rating:")}
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full h-8.5 px-2.5 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                  >
                    {CITIZEN_SEVERITIES.map((sev) => (
                      <option key={sev} value={sev} className="bg-[#111111] text-[#F8FAFC]">
                        {tPriority(sev)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Field Inspection Required Checkbox */}
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#111111] border border-[#222222]">
                <input
                  type="checkbox"
                  id="field-inspection"
                  checked={fieldInspectionRequired}
                  onChange={(e) => setFieldInspectionRequired(e.target.checked)}
                  className="size-4 text-[#0D9488] rounded border-[#222222] bg-[#0A0A0A] focus:ring-[#0D9488]"
                />
                <label htmlFor="field-inspection" className="text-xs font-semibold text-[#F8FAFC] cursor-pointer flex items-center gap-1.5 select-none">
                  <Truck className="size-3.5 text-[#2DD4BF] shrink-0" />
                  <span>{t("officer.dispatchFieldCrew", "Dispatch Field Inspection Required (Physical Crew Deployment)")}</span>
                </label>
              </div>

              {/* Conditional Resolution Evidence Fields when setting Resolved */}
              {status === "Resolved" && (
                <div className="rounded-xl border border-emerald-500/30 bg-[#0E2316]/60 p-3.5 space-y-3 text-xs min-w-0">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <FileCheck className="size-4 text-emerald-400 shrink-0" />
                    <span>{t("officer.mandatoryEvidenceTitle", "Mandatory Physical Resolution Verification Evidence")}</span>
                  </div>
                  <p className="text-[11px] text-[#A1A1AA] leading-snug">
                    {t("officer.mandatoryEvidenceDesc", "Under CivicPulse strict governance, recorded inspection notes and authorized inspector of record are mandatory before resolution certification.")}
                  </p>

                  <div className="space-y-2.5">
                    <div>
                      <label className="text-[11px] font-semibold text-[#F8FAFC] block mb-1">
                        {t("officer.labelInspectorOfRecord", "Inspector of Record:")}
                      </label>
                      <input
                        type="text"
                        value={resolutionInspector}
                        onChange={(e) => setResolutionInspector(e.target.value)}
                        placeholder={t("officer.placeholderInspector", "e.g. Inspector Marcus Vance (Badge #742)")}
                        className="w-full h-8.5 px-2.5 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-[#F8FAFC] block mb-1">
                        {t("officer.labelRemediationNotes", "Physical Remediation Findings & Evidence Notes:")}
                      </label>
                      <textarea
                        rows={2}
                        value={resolutionNotes}
                        onChange={(e) => setResolutionNotes(e.target.value)}
                        placeholder={t("officer.placeholderRemediation", "e.g., Water main sleeved with 12-inch collar...")}
                        className="w-full p-2.5 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                      />
                    </div>

                    {/* Backend Multipart Evidence Upload */}
                    <div className="pt-1">
                      <label className="text-[11px] font-semibold text-[#F8FAFC] block mb-1">
                        Upload Inspection Evidence Photo (POST /api/officer/complaints/{complaint.id}/evidence):
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            complaintService.uploadOfficerEvidence(complaint.id, {
                              evidence_type: "after",
                              file,
                            }).then((res) => {
                              if (res.success) {
                                setSuccessMsg("Inspection evidence file uploaded successfully to server.")
                                setTimeout(() => setSuccessMsg(""), 3500)
                              }
                            }).catch((err) => console.warn("Evidence upload error:", err.message))
                          }
                        }}
                        className="block w-full text-xs text-[#71717A] file:mr-2.5 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[11px] file:font-semibold file:bg-[#0D2926] file:text-[#2DD4BF] hover:file:bg-[#0F766E]/30 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* New Officer Investigation Note */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-[#F8FAFC] block">
                  {t("officer.labelAddOfficerNote", "Add Officer Investigation Note:")}
                </label>
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder={t("officer.placeholderOfficerNote", "Record dispatch directives, contractor contact, or field crew ETA...")}
                  className="w-full p-2.5 rounded-lg border border-[#222222] bg-[#111111] text-xs text-[#F8FAFC] placeholder:text-[#52525B] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                />
              </div>

              {/* Previous Officer Notes History */}
              {complaint.officerNotes && complaint.officerNotes.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#1A1A1A]">
                  <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider block font-mono">
                    {t("officer.pastOfficerNotesTitle", "Past Officer Notes & Audit Trail")}
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {complaint.officerNotes.map((note, i) => (
                      <div key={i} className="text-xs bg-[#111111] p-2.5 rounded-lg border border-[#222222]">
                        <div className="flex items-center justify-between text-[10px] text-[#71717A] mb-0.5">
                          <span className="font-semibold text-[#F8FAFC]">{note.officer}</span>
                          <span className="font-mono">{note.date}</span>
                        </div>
                        <p className="text-[#A1A1AA] text-[11px] leading-snug break-words">{note.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Save / Cancel Controls */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1A1A1A]">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onOpenChange(false)}
                  className="text-xs border-[#222222] bg-[#141414] text-[#F8FAFC] hover:bg-[#1C1C1C] rounded-lg cursor-pointer"
                >
                  {t("common.cancel", "Cancel")}
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={user?.role?.toLowerCase() === "admin"}
                  className="text-xs bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 disabled:cursor-not-allowed text-white gap-1.5 rounded-lg shadow-xs cursor-pointer"
                >
                  <Save className="size-3.5" />
                  <span>
                    {user?.role?.toLowerCase() === "admin"
                      ? "Read-Only (Admin Preview)"
                      : t("officer.btnSaveUpdates", "Save Investigation Updates")}
                  </span>
                </Button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: AI Analysis & Civic Ripple Investigation Workspace */}
          <div className="lg:col-span-6 space-y-4 min-w-0">
            {/* Sub-Tab Selector */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#080808] border border-[#1C1C1C]">
              <button
                type="button"
                onClick={() => setRightTab("ai")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  rightTab === "ai"
                    ? "bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40 shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                <Sparkles className="size-3.5" />
                <span>{t("officer.tabAiAnalysis", "AI Analysis (Backend)")}</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTab("ripple")}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  rightTab === "ripple"
                    ? "bg-[#141414] text-[#F8FAFC] border border-[#282828] shadow-xs"
                    : "text-[#71717A] hover:text-[#A1A1AA]"
                }`}
              >
                <Network className="size-3.5" />
                <span>{t("officer.tabRippleWorkspace", "Civic Ripple Workspace")}</span>
              </button>
            </div>

            {rightTab === "ai" ? (
              <AiAnalysisPanel complaint={complaint} />
            ) : (
              <section aria-label="Civic Ripple Workspace" className="min-w-0">
                <CivicRippleWorkspace
                  complaint={complaint}
                  onRelationshipReviewed={handleRelationshipReviewed}
                />
              </section>
            )}
          </div>

        </div>
      </div>

      {/* Pinned Modal Footer */}
      <div className="shrink-0 p-3.5 sm:p-4 border-t border-[#1A1A1A] bg-[#080808] flex items-center justify-between">
        <span className="text-[11px] text-[#71717A] font-mono">
          {t("common.auditedSession", "Audited Session • Municipal Officer Portal")}
        </span>
        <Button
          size="sm"
          onClick={() => onOpenChange(false)}
          className="text-xs border border-[#222222] bg-[#141414] hover:bg-[#1C1C1C] text-[#F8FAFC] rounded-lg cursor-pointer"
        >
          {t("common.close", "Close")}
        </Button>
      </div>
    </DialogContent>
  )
}

export function ComplaintInvestigationModal({
  complaint,
  open,
  onOpenChange,
  onUpdated,
  onComplaintUpdated,
  initialTab = "ai",
}) {
  const handleUpdate = onUpdated || onComplaintUpdated
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {complaint && (
        <InvestigationContent
          key={`${complaint.id}-${complaint.status}-${complaint.timeline?.length || 0}`}
          complaint={complaint}
          onOpenChange={onOpenChange}
          onUpdated={handleUpdate}
          initialTab={initialTab}
        />
      )}
    </Dialog>
  )
}

