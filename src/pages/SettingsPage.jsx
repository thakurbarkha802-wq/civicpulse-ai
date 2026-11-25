import { Sliders, Shield } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/context/LanguageContext"

export function SettingsPage() {
  const { t } = useLanguage()

  return (
    <div className="space-y-6">
      <div className="bg-[#0A0A0A] p-5 sm:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
            {t("settingsPage.systemAdmin", "System Administration")}
          </span>
          <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#292929] px-2 py-0.5 rounded-full">
            {t("brand.mockBadge", "Mock Simulation Data")}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-1">
          {t("settingsPage.title", "CivicPulse AI Configuration")}
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-2xl leading-relaxed">
          {t("settingsPage.description", "Adjust cascade correlation confidence thresholds, ward boundary telemetry, and department webhook endpoints.")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-colors">
          <CardHeader className="p-4 border-b border-[#222222] bg-[#080808]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Sliders className="size-4 text-[#14B8A6]" />
              {t("settingsPage.engineTitle", "AI Ripple Correlation Engine")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs text-[#A1A1AA]">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium text-[#F8FAFC] block">
                  {t("settingsPage.cascadeTriggerConfidence", "Cascade Trigger Confidence")}
                </span>
                <span className="text-[11px] text-[#71717A]">
                  {t("settingsPage.cascadeConfidenceDesc", "Minimum threshold to link multi-sector complaints")}
                </span>
              </div>
              <span className="font-mono font-bold text-xs bg-[#171717] text-[#14B8A6] border border-[#292929] px-2.5 py-1 rounded">85%</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[#222222]">
              <div>
                <span className="font-medium text-[#F8FAFC] block">
                  {t("settingsPage.geospatialClusterWindow", "Geospatial Cluster Window")}
                </span>
                <span className="text-[11px] text-[#71717A]">
                  {t("settingsPage.geospatialClusterDesc", "Maximum distance to group related street issues")}
                </span>
              </div>
              <span className="font-mono font-bold text-xs bg-[#171717] text-[#14B8A6] border border-[#292929] px-2.5 py-1 rounded">1.5 km</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#101010] border border-[#222222] shadow-xs">
          <CardHeader className="p-4 border-b border-[#222222]">
            <CardTitle className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
              <Shield className="size-4 text-[#14B8A6]" />
              {t("settingsPage.roleAccessTitle", "Role & Access Control")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs text-[#A1A1AA]">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium text-[#F8FAFC] block">
                  {t("settingsPage.activeRole", "Active Role")}
                </span>
                <span className="text-[11px] text-[#71717A]">
                  {t("settingsPage.activeRoleDesc", "Current session privileges")}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#14B8A6] bg-[#0D2926] border border-[#0D9488]/30 px-2.5 py-0.5 rounded-full">
                {t("settingsPage.roleOperationsLead", "Operations Lead (Admin)")}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[#222222]">
              <div>
                <span className="font-medium text-[#F8FAFC] block">
                  {t("settingsPage.sessionSecurity", "Session Security")}
                </span>
                <span className="text-[11px] text-[#71717A]">
                  {t("settingsPage.sessionSecurityDesc", "MFA Enforced for Cross-Department Dispatch")}
                </span>
              </div>
              <span className="text-xs text-[#22C55E] font-semibold bg-[#0F291E] border border-[#22C55E]/30 px-2.5 py-0.5 rounded-full">
                {t("settingsPage.enabled", "Enabled")}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
