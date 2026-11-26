import { useState, useEffect } from "react"
import {
  CheckCircle2,
  Clock,
  MapPin,
  Building2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Calendar,
  Image as ImageIcon,
  X,
  FileCheck,
  Info,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { complaintService } from "@/services/complaintService"
import { useLanguage } from "@/context/LanguageContext"

const TIMELINE_STEPS = ["Submitted", "Under Review", "In Progress", "Resolved"]

export function ComplaintDetailModal({ complaint, open, onOpenChange }) {
  const { t, tStatus, tCategory, tWard, tDepartment } = useLanguage()
  const [liveRecord, setLiveRecord] = useState(complaint)

  useEffect(() => {
    let isSubscribed = true
    if (open && complaint?.id) {
      const publicId = complaint.public_id || complaint.publicId || complaint.id
      complaintService.trackCitizenComplaint(publicId).then((res) => {
        if (isSubscribed && res && res.complaint) {
          setLiveRecord({
            ...complaint,
            ...res.complaint,
            timeline: res.tracking || res.complaint.timeline || complaint.timeline,
          })
        }
      })
    }
    return () => {
      isSubscribed = false
    }
  }, [open, complaint])

  if (!liveRecord) return null

  const activeComplaint = liveRecord
  const isResolved = activeComplaint.status === "Resolved"
  const currentStepIndex = TIMELINE_STEPS.indexOf(activeComplaint.status)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xl">
        {/* Header Banner */}
        <div className="bg-[#080808] text-white p-5 md:p-6 border-b border-[#1A1A1A]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-mono text-xs font-semibold text-[#2DD4BF] bg-[#0D2926] px-2.5 py-0.5 rounded-md border border-[#0D9488]/30">
              {activeComplaint.id}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#71717A] font-mono">
                {t("citizen.submittedDateLabel", "Logged:")} {activeComplaint.submittedDate}
              </span>
              <StatusBadge status={activeComplaint.status} />
              {activeComplaint.isLiveBackend && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                  Live Track
                </span>
              )}
            </div>
          </div>

          <DialogTitle className="text-lg md:text-xl font-bold tracking-tight text-[#F8FAFC] leading-snug">
            {activeComplaint.title}
          </DialogTitle>

          <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs text-[#A1A1AA]">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#14B8A6]" />
              {tCategory(activeComplaint.category)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 font-mono">
              <MapPin className="size-3.5 text-[#71717A]" />
              {tWard(activeComplaint.ward)}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 md:p-6 space-y-6">
          {/* Specific Location & Description */}
          <div className="space-y-3">
            <div className="rounded-xl bg-[#0E0E0E] border border-[#1C1C1C] p-4 text-xs space-y-2">
              <div className="flex items-start gap-2.5 text-[#A1A1AA]">
                <MapPin className="size-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#F8FAFC] block">
                    {t("citizen.reportedLandmark", "Reported Landmark / Location:")}
                  </span>
                  <span className="text-[#A1A1AA]">{complaint.locationAddress}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-1.5">
                {t("citizen.citizenStatement", "Citizen Statement")}
              </h4>
              <p className="text-xs text-[#A1A1AA] leading-relaxed bg-[#0E0E0E] border border-[#1C1C1C] rounded-xl p-3.5">
                {complaint.description}
              </p>
            </div>

            {/* Attached Photo Preview */}
            {complaint.photoUrl && (
              <div>
                <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <ImageIcon className="size-3.5 text-[#71717A]" />
                  {t("citizen.attachedPhoto", "Attached Grievance Photo")}
                </h4>
                <div className="rounded-xl overflow-hidden border border-[#1C1C1C] max-h-56 bg-[#0E0E0E] flex items-center justify-center">
                  <img
                    src={complaint.photoUrl}
                    alt="Citizen submitted evidence"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Assigned Department */}
          <div className="rounded-xl border border-[#1C1C1C] p-4 bg-[#0C0C0C] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-[#0D2926] border border-[#0D9488]/30 text-[#2DD4BF] flex items-center justify-center shrink-0">
                <Building2 className="size-4 text-[#2DD4BF]" />
              </div>
              <div>
                <span className="text-[11px] font-medium text-[#71717A] uppercase tracking-wider block">
                  {t("citizen.assignedDept", "Assigned Municipal Department")}
                </span>
                <span className="text-xs font-semibold text-[#F8FAFC]">
                  {complaint.assignedDepartment
                    ? tDepartment(complaint.assignedDepartment)
                    : t("citizen.pendingDeptTriage", "Pending Department Triage")}
                </span>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#A1A1AA] bg-[#141414] border border-[#222222] px-2.5 py-1 rounded-md font-mono">
              {t("officer.colSeverity", "Priority")}: {t(`status.${complaint.priority?.toLowerCase()}`, complaint.priority || "Medium")}
            </span>
          </div>

          {/* Status Progression Timeline */}
          <div>
            <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#71717A]" />
              {t("citizen.resolutionTimeline", "Municipal Resolution Timeline")}
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const isPassed = currentStepIndex >= idx
                const isCurrent = complaint.status === step

                return (
                  <div
                    key={step}
                    className={`rounded-xl p-2.5 border text-center transition-all ${
                      isCurrent
                        ? "bg-[#0D2926] border-[#0D9488] shadow-xs text-[#2DD4BF]"
                        : isPassed
                        ? "bg-[#121212] border-[#222222] text-[#F8FAFC]"
                        : "bg-[#0A0A0A] border-[#1C1C1C] text-[#52525B] opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-center mb-1">
                      {isPassed ? (
                        <CheckCircle2
                          className={`size-4 ${
                            isCurrent ? "text-[#2DD4BF]" : "text-emerald-400"
                          }`}
                        />
                      ) : (
                        <span className="size-4 rounded-full border border-[#222222] inline-block" />
                      )}
                    </div>
                    <span className="text-[11px] font-bold block">{tStatus(step)}</span>
                  </div>
                )
              })}
            </div>

            {/* Timeline Notes Log */}
            {complaint.timeline && complaint.timeline.length > 0 && (
              <div className="mt-3 space-y-2 border-l-2 border-[#0D9488]/40 pl-3 ml-2">
                {complaint.timeline.map((item, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#F8FAFC]">{tStatus(item.step)}</span>
                      <span className="text-[10px] text-[#71717A] font-mono">{item.date}</span>
                    </div>
                    <p className="text-[#A1A1AA] text-[11px] mt-0.5 leading-snug">
                      {item.notes}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resolution Evidence Section */}
          <div>
            <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <FileCheck className="size-3.5 text-[#71717A]" />
              {t("citizen.physicalRepairEvidence", "Physical Repair Evidence & Verification")}
            </h4>

            {isResolved && complaint.resolutionEvidence ? (
              <div className="rounded-xl border border-emerald-500/30 bg-[#0E2316]/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-400" />
                    <span className="text-xs font-bold text-emerald-400">
                      {t("citizen.verifiedOnSite", "Physical Resolution Verified On-Site")}
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-emerald-400 bg-[#12301E] border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-mono">
                    {complaint.resolutionEvidence.date}
                  </span>
                </div>

                <p className="text-xs text-[#E2E8F0] leading-relaxed">
                  {complaint.resolutionEvidence.evidenceNotes}
                </p>

                <div className="flex items-center justify-between text-[11px] text-[#A1A1AA] pt-2 border-t border-emerald-500/20">
                  <span>{t("citizen.inspectorOfRecord", "Inspector of Record:")}</span>
                  <span className="font-semibold font-mono text-[#F8FAFC]">
                    {complaint.resolutionEvidence.verifiedBy}
                  </span>
                </div>

                {complaint.resolutionEvidence.evidencePhoto && (
                  <div className="mt-2 rounded-lg overflow-hidden border border-emerald-500/30">
                    <img
                      src={complaint.resolutionEvidence.evidencePhoto}
                      alt="Verified on-site repair"
                      className="w-full h-44 object-cover"
                    />
                    <div className="bg-[#12301E] px-3 py-1.5 text-[10px] text-emerald-400 font-medium border-t border-emerald-500/30 font-mono">
                      {t("citizen.sitePhotoNote", "Site verification photograph registered with municipal audit ID")}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-[#F59E0B]/30 bg-[#251A0A]/60 p-3.5 text-xs text-[#F59E0B] flex items-start gap-2.5">
                <Info className="size-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-semibold block text-[#F59E0B]">
                    {t("citizen.evidencePending", "Resolution Evidence Pending Field Crew Verification")}
                  </span>
                  <p className="text-[11px] text-[#FDE68A] leading-snug">
                    {t("citizen.evidencePendingDesc", "Under CivicPulse strict civic governance, complaints are not certified as physically resolved until photographic inspection records and quality sign-offs are submitted by authorized inspectors.")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* AI-Suggested Potential Relationships */}
          {complaint.aiRelatedComplaints && complaint.aiRelatedComplaints.length > 0 && (
            <div>
              <div className="rounded-xl border border-[#0D9488]/30 bg-[#0A1615] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-[#2DD4BF]">
                  <Sparkles className="size-4 text-[#14B8A6]" />
                  <span className="text-xs font-bold">
                    {t("citizen.aiCorrelationTitle", "Heuristic Correlation: Potential Co-Occurring Grievances")}
                  </span>
                </div>

                <div className="text-[10px] text-[#2DD4BF] bg-[#080808]/80 p-2 rounded-lg border border-[#0D9488]/30 leading-snug">
                  {t("citizen.aiCorrelationNotice", "Notice: These are AI-suggested geospatial and utility correlations based on proximity. They represent potential systemic relationships, not proven causation.")}
                </div>

                <div className="space-y-2 pt-1">
                  {complaint.aiRelatedComplaints.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0C0C0C] rounded-lg p-2.5 border border-[#1C1C1C] text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#F8FAFC] text-xs">
                          {item.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-1.5 py-0.5 rounded">
                          {item.proximity}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#A1A1AA] leading-snug">
                        {item.categoryLink || item.reason}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#1A1A1A] bg-[#080808] flex items-center justify-end">
          <Button
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-xs border border-[#222222] bg-[#121212] hover:bg-[#1A1A1A] text-[#F8FAFC] rounded-lg cursor-pointer"
          >
            {t("common.close", "Close Details")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
