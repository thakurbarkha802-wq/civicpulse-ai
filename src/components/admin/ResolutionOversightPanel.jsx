import { useState, useMemo } from "react"
import {
  ClipboardCheck,
  Camera,
  ShieldCheck,
  RotateCcw,
  Eye,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Inbox,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/common/StatusBadge"
import { adminCertifyResolution } from "@/data/citizenData"
import { useLanguage } from "@/context/LanguageContext"

function CertificationDialog({ complaint, open, onOpenChange, onCertified }) {
  const { t, tDepartment } = useLanguage()
  const [adminNotes, setAdminNotes] = useState("")
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  const handleCertify = (certified) => {
    if (!adminNotes.trim() || adminNotes.trim().length < 5) {
      setError(t("admin.adminNotesPlaceholder", "Admin notes are required (minimum 5 characters)."))
      return
    }
    setError("")
    const result = adminCertifyResolution(complaint.id, {
      certified,
      adminNotes: adminNotes.trim(),
      adminName: "Dr. Maya Chen",
    })
    if (result) {
      setDone(true)
      onCertified(result)
    }
  }

  if (!complaint) return null

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) { setDone(false); setAdminNotes(""); setError("") } onOpenChange(v) }}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto bg-[#101010] border border-[#222222] shadow-xl rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-base font-bold text-[#F8FAFC] flex items-center gap-2">
            <ShieldCheck className="size-4 text-[#14B8A6]" />
            {t("citizen.physicalRepairEvidence", "Resolution Evidence Review")}
          </DialogTitle>
          <DialogDescription className="text-[11px] text-[#A1A1AA]">
            {t("admin.oversightDesc", "Verify the physical resolution evidence before certifying or returning for re-inspection.")}
          </DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="flex flex-col items-center py-8 space-y-3">
            <CheckCircle2 className="size-8 text-[#22C55E]" />
            <p className="text-sm font-semibold text-[#F8FAFC]">{t("admin.reassignSuccessTitle", "Action recorded.")}</p>
            <p className="text-xs text-[#A1A1AA]">{t("admin.reassignSuccessDesc", "The administrative action has been logged to the audit trail.")}</p>
            <DialogClose render={
              <Button size="sm" className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs mt-2">{t("common.close", "Close")}</Button>
            } />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Complaint info */}
            <div className="p-3 rounded-lg bg-[#141414] border border-[#222222] space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#14B8A6] bg-[#171717] px-2 py-0.5 rounded border border-[#292929]">
                  {complaint.id}
                </span>
                <StatusBadge status={complaint.status} />
              </div>
              <h4 className="text-xs font-semibold text-[#F8FAFC]">{complaint.title}</h4>
              <p className="text-[11px] text-[#A1A1AA]">{complaint.assignedDepartment ? tDepartment(complaint.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")}</p>
            </div>

            {/* Evidence summary */}
            {complaint.resolutionEvidence ? (
              <div className="p-3 rounded-lg bg-[#0F291E]/50 border border-[#22C55E]/30 space-y-2">
                <h4 className="text-xs font-semibold text-[#22C55E] flex items-center gap-1.5">
                  <Camera className="size-3.5" /> {t("citizen.physicalRepairEvidence", "Submitted Evidence")}
                </h4>
                <p className="text-[11px] text-[#E2E8F0] leading-relaxed">
                  {complaint.resolutionEvidence.evidenceNotes || t("citizen.evidencePending", "No evidence notes submitted.")}
                </p>
                <div className="flex items-center gap-2 text-[10px] text-[#22C55E]">
                  <span>{t("citizen.inspectorOfRecord", "Inspector:")} <strong>{complaint.resolutionEvidence.verifiedBy || "N/A"}</strong></span>
                  <span>•</span>
                  <span>{complaint.resolutionEvidence.date || "Date pending"}</span>
                </div>
                {complaint.resolutionEvidence.evidencePhoto && (
                  <div className="mt-2 rounded-lg overflow-hidden border border-[#22C55E]/30 max-h-40">
                    <img
                      src={complaint.resolutionEvidence.evidencePhoto}
                      alt="Resolution evidence"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-[#251A0A]/60 border border-[#F59E0B]/30 text-xs text-[#F59E0B] flex items-start gap-2">
                <AlertTriangle className="size-3.5 shrink-0 mt-0.5" />
                <span>
                  <strong>{t("citizen.evidencePending", "No resolution evidence submitted.")}</strong> {t("citizen.evidencePendingDesc", "Physical resolution cannot be certified without inspector field evidence.")}
                </span>
              </div>
            )}

            <Separator className="bg-[#222222]" />

            {/* Admin Notes */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-[#F8FAFC]">
                {t("admin.adminNotesLabel", "Administrative Certification Notes *")}
              </Label>
              <Textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder={t("admin.adminNotesPlaceholder", "Enter your assessment of the resolution evidence...")}
                rows={3}
                className="text-xs bg-[#171717] border-[#292929] text-[#F8FAFC] placeholder:text-[#71717A] focus-visible:ring-[#0D9488] resize-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[#2A1215] border border-[#EF4444]/30 text-xs text-[#EF4444]">
                <AlertTriangle className="size-3.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCertify(false)}
                className="text-xs text-[#EF4444] border-[#EF4444]/30 bg-[#2A1215] hover:bg-[#2A1215]/80 gap-1.5"
                disabled={!complaint.resolutionEvidence}
              >
                <RotateCcw className="size-3.5" />
                {t("admin.btnReturnReinspection", "Return for Re-inspection")}
              </Button>
              <Button
                size="sm"
                onClick={() => handleCertify(true)}
                className="bg-[#166534] hover:bg-[#15803D] text-white text-xs gap-1.5 border border-[#22C55E]/40"
                disabled={!complaint.resolutionEvidence}
              >
                <ShieldCheck className="size-3.5" />
                {t("admin.btnCertifyResolution", "Certify Physical Resolution")}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

export function ResolutionOversightPanel({ complaints = [], onDataChanged }) {
  const { t, tDepartment, tWard } = useLanguage()
  const [activeTab, setActiveTab] = useState("awaiting-inspection")
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [certDialogOpen, setCertDialogOpen] = useState(false)

  const categorized = useMemo(() => {
    const awaitingInspection = complaints.filter(
      (c) => c.fieldInspectionRequired && c.status !== "Resolved"
    )
    const pendingEvidence = complaints.filter(
      (c) =>
        c.status === "In Progress" &&
        !c.resolutionEvidence &&
        !c.fieldInspectionRequired
    )
    const evidenceSubmitted = complaints.filter(
      (c) => c.resolutionEvidence && !c.resolutionEvidence.adminCertified
    )
    const certified = complaints.filter(
      (c) => c.resolutionEvidence?.adminCertified === true
    )

    return { awaitingInspection, pendingEvidence, evidenceSubmitted, certified }
  }, [complaints])

  const handleOpenReview = (complaint) => {
    setSelectedComplaint(complaint)
    setCertDialogOpen(true)
  }

  const handleCertified = (updatedRecord) => {
    if (onDataChanged) onDataChanged(updatedRecord)
  }

  const renderComplaintRow = (item, showReviewAction = false) => (
    <div
      key={item.id}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg border border-[#222222] bg-[#141414] hover:border-[#14B8A6]/40 hover:bg-[#171717] transition-colors"
    >
      <div className="space-y-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[11px] font-bold text-[#14B8A6] bg-[#171717] px-2 py-0.5 rounded border border-[#292929]">
            {item.id}
          </span>
          <StatusBadge status={item.status} />
          <StatusBadge status={item.priority || "Medium"} />
        </div>
        <h4 className="text-xs font-semibold text-[#F8FAFC] line-clamp-1">{item.title}</h4>
        <p className="text-[10px] text-[#A1A1AA]">
          {item.assignedDepartment ? tDepartment(item.assignedDepartment) : t("citizen.pendingDeptTriage", "Unassigned")} • {tWard(item.ward)}
        </p>
        {item.resolutionEvidence && (
          <div className="text-[10px] text-[#22C55E] flex items-center gap-1">
            <Camera className="size-2.5" />
            {t("citizen.physicalRepairEvidence", "Evidence from")} {item.resolutionEvidence.verifiedBy || "field inspector"} • {item.resolutionEvidence.date || "pending"}
          </div>
        )}
      </div>

      {showReviewAction && (
        <Button
          size="sm"
          onClick={() => handleOpenReview(item)}
          className="text-xs h-7 px-3 border border-[#292929] bg-[#171717] hover:bg-[#1C1C1C] text-[#F8FAFC] gap-1 shrink-0"
        >
          <Eye className="size-3" />
          {t("common.openDetails", "Review")}
        </Button>
      )}
    </div>
  )

  const renderEmptyState = (message) => (
    <div className="text-center py-8 text-[#71717A]">
      <Inbox className="size-7 mx-auto mb-2 text-[#71717A]" />
      <p className="text-xs font-medium text-[#A1A1AA]">{message}</p>
    </div>
  )

  return (
    <>
      <Card className="bg-[#101010] border border-[#222222] shadow-xs">
        <CardHeader className="p-4 sm:p-5 border-b border-[#222222]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#171717] border border-[#292929] text-white">
                <ClipboardCheck className="size-4 text-[#14B8A6]" />
              </span>
              <div>
                <CardTitle className="text-sm font-semibold text-[#F8FAFC] tracking-tight">
                  {t("admin.oversightTitle", "Resolution Oversight & Certification")}
                </CardTitle>
                <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                  {t("admin.oversightDesc", "Track physical repair completion, review inspector evidence, and certify resolutions.")}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-5">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-[#171717] border border-[#292929] p-1 mb-4">
              <TabsTrigger value="awaiting-inspection" className="text-[11px] font-medium px-2.5 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-[#F8FAFC]">
                <Clock className="size-3 mr-1" />
                {t("officer.dispatchFieldCrew", "Field Inspection")} ({categorized.awaitingInspection.length})
              </TabsTrigger>
              <TabsTrigger value="pending-evidence" className="text-[11px] font-medium px-2.5 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-[#F8FAFC]">
                <Camera className="size-3 mr-1" />
                {t("citizen.evidencePending", "Pending Evidence")} ({categorized.pendingEvidence.length})
              </TabsTrigger>
              <TabsTrigger value="evidence-submitted" className="text-[11px] font-medium px-2.5 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-[#F8FAFC]">
                <Eye className="size-3 mr-1" />
                {t("admin.tabAwaitingCertification", "Review Ready")} ({categorized.evidenceSubmitted.length})
              </TabsTrigger>
              <TabsTrigger value="certified" className="text-[11px] font-medium px-2.5 py-1.5 text-[#A1A1AA] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-[#F8FAFC]">
                <ShieldCheck className="size-3 mr-1" />
                {t("admin.tabCertifiedClosed", "Certified")} ({categorized.certified.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="awaiting-inspection" className="m-0 space-y-2">
              {categorized.awaitingInspection.length > 0
                ? categorized.awaitingInspection.map((c) => renderComplaintRow(c, false))
                : renderEmptyState(t("common.noRecordsFound", "No complaints awaiting field inspection."))}
            </TabsContent>

            <TabsContent value="pending-evidence" className="m-0 space-y-2">
              {categorized.pendingEvidence.length > 0
                ? categorized.pendingEvidence.map((c) => renderComplaintRow(c, false))
                : renderEmptyState(t("common.noRecordsFound", "No complaints pending evidence submission."))}
            </TabsContent>

            <TabsContent value="evidence-submitted" className="m-0 space-y-2">
              {categorized.evidenceSubmitted.length > 0
                ? categorized.evidenceSubmitted.map((c) => renderComplaintRow(c, true))
                : renderEmptyState(t("common.noRecordsFound", "No resolution evidence awaiting administrative review."))}
            </TabsContent>

            <TabsContent value="certified" className="m-0 space-y-2">
              {categorized.certified.length > 0
                ? categorized.certified.map((c) => renderComplaintRow(c, false))
                : renderEmptyState(t("common.noRecordsFound", "No resolutions have been administratively certified yet."))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <CertificationDialog
        complaint={selectedComplaint}
        open={certDialogOpen}
        onOpenChange={setCertDialogOpen}
        onCertified={handleCertified}
      />
    </>
  )
}

