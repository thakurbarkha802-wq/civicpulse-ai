import { Link } from "react-router-dom"
import {
  Network,
  Droplets,
  AlertTriangle,
  Bus,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MOCK_RIPPLE_INCIDENT } from "@/data/mockData"
import { useLanguage } from "@/context/LanguageContext"

const STAGE_ICONS = {
  Droplets: Droplets,
  AlertTriangle: AlertTriangle,
  Bus: Bus,
  ShieldCheck: ShieldCheck,
}

export function CivicRipplePanel() {
  const { t, tStatus, tDepartment } = useLanguage()
  const incident = MOCK_RIPPLE_INCIDENT

  return (
    <Card className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-2xl shadow-xs overflow-hidden">
      {/* Top Banner / Headline */}
      <div className="bg-[#080808] p-5 sm:p-6 text-white border-b border-[#1A1A1A]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="p-1 rounded-md bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/30">
                <Network className="size-3.5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
                {t("ripple.intelligenceBadge", "Civic Ripple Intelligence")}
              </span>
              <span className="text-[10px] bg-[#141414] text-[#A1A1AA] border border-[#222222] px-2 py-0.5 rounded-full font-mono">
                {t("ripple.liveCascadeActive", "Simulated Cascade Model")}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
              {t("ripple.incidentTitle", incident.title)}
            </h3>
            <p className="text-xs text-[#A1A1AA] flex items-center gap-2 flex-wrap">
              <span>{t("ripple.incidentLocation", incident.location)}</span>
              <span className="text-[#52525B]">•</span>
              <span className="text-[#2DD4BF] font-mono font-medium">
                {t("ripple.incidentConfidence", incident.confidenceScore)}
              </span>
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={
              <Link
                to="/ripple-explorer"
                className="bg-[#0D9488] hover:bg-[#0F766E] text-white border-transparent text-xs font-medium gap-1.5 shrink-0 inline-flex items-center px-3.5 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <span>{t("ripple.launchExplorer", "Launch Explorer")}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            }
          />
        </div>

        {/* Quantified Impact Banner */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3.5 border-t border-[#1A1A1A]">
          <div className="p-3.5 rounded-xl border border-[#191919] bg-[#0C0C0C] flex items-center gap-3 text-xs text-[#A1A1AA]">
            <div className="p-2 rounded-lg bg-[#251A0A]/80 text-[#F59E0B] border border-[#F59E0B]/20 shrink-0">
              <Zap className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase text-[#71717A] font-semibold tracking-wider block">
                {t("ripple.preventedLoss", "Projected Damage (Model):")}
              </span>
              <span className="text-sm sm:text-base text-[#F8FAFC] font-bold font-mono">
                {t("ripple.incidentPreventedLoss", incident.preventedLoss)}
              </span>
            </div>
          </div>
          <div className="p-3.5 rounded-xl border border-[#191919] bg-[#0C0C0C] flex items-center gap-3 text-xs text-[#A1A1AA]">
            <div className="p-2 rounded-lg bg-[#0D2926]/80 text-[#2DD4BF] border border-[#0D9488]/25 shrink-0">
              <ShieldCheck className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase text-[#71717A] font-semibold tracking-wider block">
                {t("ripple.transitImpact", "Projected Transit Impact:")}
              </span>
              <span className="text-sm sm:text-base text-[#F8FAFC] font-bold font-mono">
                {t("ripple.incidentTimeSaved", incident.timeSaved)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ripple Cascade Stages Chain */}
      <CardContent className="p-5 sm:p-6 bg-[#0A0A0A]">
        <div className="text-xs font-medium text-[#71717A] uppercase tracking-wider mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span>{t("ripple.containmentTitle", "Cascading Multi-Sector Failure Containment")}</span>
          <span className="text-[11px] text-[#A1A1AA] normal-case font-mono">
            {t("ripple.linkedNodes", "4 Linked Department Nodes")}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch relative">
          {incident.stages.map((stage) => {
            const Icon = STAGE_ICONS[stage.icon] || Droplets
            const isRoot = stage.step === 1

            return (
              <div
                key={stage.step}
                className={`relative rounded-xl p-4 border transition-all flex flex-col justify-between h-full ${
                  isRoot
                    ? "bg-[#0A1615] border-[#0D9488]/35 shadow-xs"
                    : "bg-[#0C0C0C] border-[#1C1C1C] hover:border-[#282828]"
                }`}
              >
                <div>
                  {/* Node Step Marker */}
                  <div className="flex items-center justify-between gap-1 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`size-6 rounded-lg flex items-center justify-center shrink-0 ${
                          isRoot
                            ? "bg-[#0D9488] text-white shadow-xs"
                            : "bg-[#141414] text-[#A1A1AA] border border-[#222222]"
                        }`}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider font-mono">
                        {t("ripple.node", "Node")} 0{stage.step}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                        isRoot
                          ? "bg-[#0D2926] text-[#2DD4BF] border-[#0D9488]/30"
                          : "bg-[#141414] text-[#A1A1AA] border-[#222222]"
                      }`}
                    >
                      {t(`ripple.cascade${stage.status}`, tStatus(stage.status))}
                    </span>
                  </div>

                  {/* Title & Department */}
                  <div className="min-h-[2.75rem]">
                    <h4
                      className="text-xs font-semibold text-[#F8FAFC] line-clamp-1"
                      title={t(`ripple.stage${stage.step}Title`, stage.title)}
                    >
                      {t(`ripple.stage${stage.step}Title`, stage.title)}
                    </h4>
                    <p className="text-[11px] font-medium text-[#14B8A6] mt-0.5 truncate">
                      {stage.department === "Water Works Dept"
                        ? t("ripple.deptWaterWorks", stage.department)
                        : stage.department === "Roads & Highways"
                        ? t("ripple.deptRoadsHighways", stage.department)
                        : stage.department === "Metropolitan Transit"
                        ? t("ripple.deptMetroTransit", stage.department)
                        : stage.department === "Public Health Safety"
                        ? t("ripple.deptPublicHealth", stage.department)
                        : tDepartment(stage.department)}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-[#A1A1AA] mt-2.5 leading-relaxed line-clamp-3">
                  {t(`ripple.stage${stage.step}Detail`, stage.detail)}
                </p>
              </div>
            )
          })}
        </div>

        {/* Narrative Footer */}
        <div className="mt-4 p-3.5 rounded-xl bg-[#0C0C0C] border border-[#1A1A1A] flex items-start sm:items-center gap-3 text-xs text-[#A1A1AA]">
          <Sparkles className="size-4 text-[#14B8A6] shrink-0 mt-0.5 sm:mt-0" />
          <span className="leading-relaxed">
            <strong className="text-[#F8FAFC] font-semibold">
              {t("ripple.actionSynthesisTitle", "Civic Action Synthesis:")}
            </strong>{" "}
            {t(
              "ripple.actionSynthesisDesc",
              "By correlating citizen moisture reports with acoustic water telemetry, CivicPulse AI dispatched synchronized road excavation before pavement collapse occurred."
            )}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
