import { useState } from "react"
import {
  Upload,
  Image as ImageIcon,
  X,
  AlertCircle,
  CheckCircle2,
  MapPin,
  FileText,
  Building,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import {
  CITIZEN_CATEGORIES,
  CITIZEN_WARDS,
} from "@/data/citizenData"
import { complaintService } from "@/services/complaintService"
import { useLanguage } from "@/context/LanguageContext"

const SAMPLE_PHOTOS = [
  {
    name: "Oak St Pothole",
    url: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Water Main Leak",
    url: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Culvert Silt Block",
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
  },
]

export function ComplaintSubmissionForm({ onSuccess, onCancel }) {
  const { t, tCategory, tWard, tDepartment, tStatus } = useLanguage()
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Roads")
  const [ward, setWard] = useState(CITIZEN_WARDS[3]) // Ward 4 default
  const [locationAddress, setLocationAddress] = useState("")
  const [description, setDescription] = useState("")
  const [photoUrl, setPhotoUrl] = useState(null)
  const [photoName, setPhotoName] = useState("")
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedRecord, setSubmittedRecord] = useState(null)

  // Handle local file upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        photo: t("citizen.errPhotoType", "Please select an image file (JPG, PNG, WebP)."),
      }))
      return
    }

    setPhotoName(file.name)
    const reader = new FileReader()
    reader.onload = (event) => {
      setPhotoUrl(event.target?.result)
      setErrors((prev) => {
        const next = { ...prev }
        delete next.photo
        return next
      })
    }
    reader.readAsDataURL(file)
  }

  const handleSelectSamplePhoto = (sample) => {
    setPhotoUrl(sample.url)
    setPhotoName(sample.name)
    setErrors((prev) => {
      const next = { ...prev }
      delete next.photo
      return next
    })
  }

  const handleRemovePhoto = () => {
    setPhotoUrl(null)
    setPhotoName("")
  }

  const validate = () => {
    const errs = {}
    if (!title.trim()) {
      errs.title = t("citizen.errTitleRequired", "Please provide a concise title for the issue.")
    } else if (title.trim().length < 5) {
      errs.title = t("citizen.errTitleMin", "Title should be at least 5 characters long.")
    }

    if (!locationAddress.trim()) {
      errs.locationAddress = t("citizen.errLocationRequired", "Please specify a street address, intersection, or landmark.")
    }

    if (!description.trim()) {
      errs.description = t("citizen.errDescRequired", "Please describe the problem to help field crews identify the fault.")
    } else if (description.trim().length < 15) {
      errs.description = t("citizen.errDescMin", "Please provide more detail (at least 15 characters).")
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    try {
      const res = await complaintService.submitComplaint({
        title,
        description,
        category,
        latitude: 28.6139,
        longitude: 77.2090,
        location_label: `${ward} • ${locationAddress}`,
        photoUrl,
      })

      const created = res.complaint
      setSubmittedRecord(created)
      if (onSuccess) {
        onSuccess(created)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetForm = () => {
    setTitle("")
    setCategory("Roads")
    setWard(CITIZEN_WARDS[3])
    setLocationAddress("")
    setDescription("")
    setPhotoUrl(null)
    setPhotoName("")
    setErrors({})
    setSubmittedRecord(null)
  }

  // Success Feedback Screen
  if (submittedRecord) {
    return (
      <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
        <div className="bg-[#080808] p-6 sm:p-7 text-white text-center border-b border-[#1A1A1A]">
          <div className="size-12 rounded-2xl bg-[#0D2926] border border-[#0D9488]/35 flex items-center justify-center mx-auto mb-3 shadow-xs">
            <CheckCircle2 className="size-6 text-[#2DD4BF]" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF] bg-[#0D2926] border border-[#0D9488]/30 px-3 py-1 rounded-full font-mono">
            {t("citizen.successTitle", "Grievance Registered Successfully")}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-3 text-[#F8FAFC]">
            Ticket #{submittedRecord.id}
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 max-w-md mx-auto leading-relaxed">
            {t("citizen.successSubtitle", "Your complaint has been queued for municipal dispatch. You can track progress, timeline updates, and resolution verification in your dashboard.")}
          </p>
        </div>

        <CardContent className="p-6 space-y-5">
          <div className="rounded-xl bg-[#0C0C0C] border border-[#1C1C1C] p-4 space-y-2.5 text-xs text-[#A1A1AA]">
            <div className="flex justify-between items-center py-1 border-b border-[#1A1A1A]">
              <span className="text-[#71717A]">{t("citizen.fieldTitle", "Subject")}:</span>
              <span className="font-semibold text-[#F8FAFC]">{submittedRecord.title}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#1A1A1A]">
              <span className="text-[#71717A]">{t("citizen.fieldCategory", "Category")} & {t("citizen.fieldWard", "Ward")}:</span>
              <span className="font-medium text-[#F8FAFC]">
                {tCategory(submittedRecord.category)} • {tWard(submittedRecord.ward)}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-[#1A1A1A]">
              <span className="text-[#71717A]">{t("citizen.autoAssignedDept", "Assigned Department")}:</span>
              <span className="font-medium text-[#2DD4BF]">
                {tDepartment(submittedRecord.assignedDepartment)}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-[#71717A]">{t("citizen.submissionStatusLabel", "Initial Status")}:</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#251A0A]/70 text-[#F59E0B] border border-[#F59E0B]/25">
                <span className="size-1.5 rounded-full bg-[#F59E0B]" />
                {tStatus(submittedRecord.status)}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0A1615] border border-[#0D9488]/30 flex items-center gap-2.5 text-xs text-[#2DD4BF]">
            <Sparkles className="size-4 shrink-0 text-[#14B8A6]" />
            <span className="leading-snug">
              <strong className="text-white">CivicPulse Heuristic Clustering:</strong> {t("citizen.aiCorrelationNotice", "This grievance will be cross-referenced with nearby citizen reports to detect potential cascading infrastructure faults.")}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetForm}
              className="w-full sm:w-auto text-xs border-[#222222] bg-[#121212] text-[#F8FAFC] hover:bg-[#1A1A1A] cursor-pointer rounded-lg"
            >
              {t("citizen.btnFileAnother", "Submit Another Problem")}
            </Button>
            {onCancel && (
              <Button
                size="sm"
                onClick={onCancel}
                className="w-full sm:w-auto text-xs bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer rounded-lg shadow-xs"
              >
                {t("citizen.tabMyComplaints", "Go to My Complaints")}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
      <CardHeader className="p-5 sm:p-6 border-b border-[#1A1A1A] bg-[#080808]">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-xl bg-[#0D2926] border border-[#0D9488]/35 flex items-center justify-center text-[#2DD4BF] shadow-xs">
            <FileText className="size-4" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-[#F8FAFC] tracking-tight">
              {t("citizen.formTitle", "Report a Municipal Problem")}
            </CardTitle>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              {t("citizen.formSubtitle", "Submit an issue for automated municipal routing and cross-agency tracking.")}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Complaint Title */}
          <div className="space-y-1.5">
            <Label htmlFor="complaint-title" className="text-xs font-semibold text-[#F8FAFC]">
              {t("citizen.fieldTitle", "Problem Title")} <span className="text-red-500">*</span>
            </Label>
            <Input
              id="complaint-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("citizen.fieldTitlePlaceholder", "e.g., Deep pothole at Elm St & 5th Ave crossing")}
              className={`text-xs h-9 bg-[#111111] border-[#222222] hover:border-[#2E2E2E] focus-visible:border-[#0D9488] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg ${errors.title ? "border-red-500 focus-visible:ring-red-400" : ""}`}
            />
            {errors.title && (
              <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                <AlertCircle className="size-3 shrink-0" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Category & Ward Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category Select */}
            <div className="space-y-1.5">
              <Label htmlFor="complaint-category" className="text-xs font-semibold text-[#F8FAFC]">
                {t("citizen.fieldCategory", "Category")} <span className="text-red-500">*</span>
              </Label>
              <select
                id="complaint-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488] focus:border-[#0D9488]"
              >
                {CITIZEN_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#111111] text-[#F8FAFC]">
                    {tCategory(cat)}
                  </option>
                ))}
              </select>
            </div>

            {/* Ward Select */}
            <div className="space-y-1.5">
              <Label htmlFor="complaint-ward" className="text-xs font-semibold text-[#F8FAFC]">
                {t("citizen.fieldWard", "Municipal Ward")} <span className="text-red-500">*</span>
              </Label>
              <select
                id="complaint-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-[#222222] hover:border-[#2E2E2E] bg-[#111111] text-xs text-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#0D9488] focus:border-[#0D9488]"
              >
                {CITIZEN_WARDS.map((w) => (
                  <option key={w} value={w} className="bg-[#111111] text-[#F8FAFC]">
                    {tWard(w)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Location / Street Address */}
          <div className="space-y-1.5">
            <Label htmlFor="complaint-address" className="text-xs font-semibold text-[#F8FAFC]">
              {t("citizen.fieldLocation", "Street Address or Landmark")} <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-[#71717A]" />
              <Input
                id="complaint-address"
                value={locationAddress}
                onChange={(e) => setLocationAddress(e.target.value)}
                placeholder={t("citizen.fieldLocationPlaceholder", "e.g., Outside 142 Oak Street, near bus stop 12")}
                className={`text-xs h-9 pl-8 bg-[#111111] border-[#222222] hover:border-[#2E2E2E] focus-visible:border-[#0D9488] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg ${errors.locationAddress ? "border-red-500 focus-visible:ring-red-400" : ""}`}
              />
            </div>
            {errors.locationAddress && (
              <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                <AlertCircle className="size-3 shrink-0" />
                {errors.locationAddress}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="complaint-description" className="text-xs font-semibold text-[#F8FAFC]">
              {t("citizen.fieldDescription", "Detailed Description")} <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="complaint-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("citizen.fieldDescriptionPlaceholder", "Describe the condition, size, duration, and any immediate hazards...")}
              className={`text-xs bg-[#111111] border-[#222222] hover:border-[#2E2E2E] focus-visible:border-[#0D9488] text-[#F8FAFC] placeholder:text-[#52525B] rounded-lg ${errors.description ? "border-red-500 focus-visible:ring-red-400" : ""}`}
            />
            {errors.description && (
              <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                <AlertCircle className="size-3 shrink-0" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Photo Attachment with Preview */}
          <div className="space-y-2">
            <Label className="text-xs font-semibold text-[#F8FAFC] flex items-center justify-between">
              <span>{t("citizen.fieldPhoto", "Photo Attachment (Optional)")}</span>
              <span className="text-[11px] font-normal text-[#71717A]">
                {t("citizen.fieldPhotoHelp", "Helps dispatch teams verify severity")}
              </span>
            </Label>

            {photoUrl ? (
              <div className="relative rounded-xl border border-[#0D9488]/35 bg-[#0A1615] p-3 flex items-center gap-3">
                <img
                  src={photoUrl}
                  alt="Attachment Preview"
                  className="size-16 rounded-lg object-cover border border-[#0D9488]/30 shrink-0"
                />
                <div className="flex-1 min-w-0 text-xs">
                  <div className="flex items-center gap-1.5 text-[#2DD4BF] font-medium truncate">
                    <ImageIcon className="size-3.5 shrink-0" />
                    <span className="truncate">{photoName || "Photo Attached"}</span>
                  </div>
                  <span className="text-[11px] text-[#A1A1AA] block mt-0.5">
                    {t("citizen.samplePhotos", "Ready to attach with submission")}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleRemovePhoto}
                  className="size-7 text-[#A1A1AA] hover:text-red-400 hover:bg-[#141414] rounded-lg"
                  aria-label={t("citizen.removePhoto", "Remove attached photo")}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="border border-dashed border-[#222222] hover:border-[#0D9488]/50 rounded-xl p-4 text-center transition-colors bg-[#0D0D0D]">
                  <Upload className="size-6 text-[#71717A] mx-auto mb-1.5" />
                  <p className="text-xs font-medium text-[#F8FAFC]">
                    {t("citizen.dragDropPhoto", "Upload a photo from your device")}
                  </p>
                  <p className="text-[11px] text-[#71717A] mt-0.5">
                    {t("citizen.photoFormats", "Supports JPG, PNG or WebP up to 5MB")}
                  </p>
                  <label className="mt-2.5 inline-block cursor-pointer">
                    <span className="px-3.5 py-1.5 rounded-lg bg-[#171717] border border-[#262626] text-xs font-medium text-[#F8FAFC] hover:bg-[#202020] transition-colors shadow-2xs">
                      {t("citizen.fieldPhoto", "Choose Image File")}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Quick Sample Photos for Testing */}
                <div className="flex items-center gap-2 pt-1 flex-wrap">
                  <span className="text-[11px] text-[#71717A] shrink-0">{t("citizen.samplePhotos", "Sample photo presets:")}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_PHOTOS.map((sample) => (
                      <button
                        key={sample.name}
                        type="button"
                        onClick={() => handleSelectSamplePhoto(sample)}
                        className="text-[10px] font-medium text-[#2DD4BF] bg-[#0D2926] hover:bg-[#0F3834] px-2.5 py-0.5 rounded-md border border-[#0D9488]/30 transition-colors cursor-pointer"
                      >
                        + {sample.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {errors.photo && (
              <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                <AlertCircle className="size-3 shrink-0" />
                {errors.photo}
              </p>
            )}
          </div>

          {/* Form Actions */}
          <div className="pt-3 border-t border-[#1A1A1A] flex items-center justify-between">
            <div className="text-[11px] text-[#71717A] flex items-center gap-1.5 font-mono">
              <ShieldCheck className="size-3.5 text-[#14B8A6]" />
              <span>{t("brand.mockBadge", "Stored in local demonstration state")}</span>
            </div>

            <div className="flex items-center gap-2">
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onCancel}
                  className="text-xs border-[#222222] bg-[#121212] text-[#F8FAFC] hover:bg-[#1A1A1A] rounded-lg cursor-pointer"
                >
                  {t("common.cancel", "Cancel")}
                </Button>
              )}
              <Button
                type="submit"
                size="sm"
                disabled={isSubmitting}
                className="text-xs font-medium bg-[#0D9488] hover:bg-[#0F766E] text-white gap-1.5 rounded-lg shadow-xs cursor-pointer"
              >
                {isSubmitting ? (
                  <span>{t("citizen.submitting", "Registering...")}</span>
                ) : (
                  <>
                    <span>{t("citizen.btnSubmit", "Submit Complaint")}</span>
                    <ArrowRight className="size-3.5" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

