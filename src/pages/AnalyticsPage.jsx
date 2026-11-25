import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/context/LanguageContext"

export function AnalyticsPage() {
  const { t } = useLanguage()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#0A0A0A] p-5 sm:p-6 rounded-2xl border border-[#222222] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#14B8A6]">
            {t("analyticsPage.telemetryBadge", "Performance Telemetry")}
          </span>
          <span className="text-[10px] font-medium text-[#A1A1AA] bg-[#141414] border border-[#292929] px-2 py-0.5 rounded-full">
            {t("brand.mockBadge", "Mock Simulation Data")}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mt-1">
          {t("analyticsPage.title", "Civic Analytics & Resolution Velocity")}
        </h2>
        <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-2xl leading-relaxed">
          {t("analyticsPage.description", "Historical and predictive metrics tracking civic response SLAs, complaint clustering accuracy, and citizen satisfaction.")}
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-5">
            <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
              {t("analyticsPage.mttrTitle", "Mean Time to Resolution (MTTR)")}
            </span>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {t("analyticsPage.mttrValue", "4h 18m")}
            </div>
            <p className="text-xs text-[#22C55E] font-medium mt-1">
              {t("analyticsPage.mttrSub", "-32m improvement vs municipal target")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-5">
            <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
              {t("analyticsPage.precisionTitle", "AI Cluster Precision")}
            </span>
            <div className="mt-2 text-2xl font-bold text-[#14B8A6]">
              {t("analyticsPage.precisionValue", "96.4%")}
            </div>
            <p className="text-xs text-[#A1A1AA] mt-1">
              {t("analyticsPage.precisionSub", "Across 842 correlated ticket groups")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#0A0A0A] border border-[#222222] shadow-xs hover:border-[#333333] transition-all">
          <CardContent className="p-5">
            <span className="text-xs font-medium text-[#71717A] uppercase tracking-wider">
              {t("analyticsPage.sentimentTitle", "Citizen Sentiment Index")}
            </span>
            <div className="mt-2 text-2xl font-bold text-[#F8FAFC]">
              {t("analyticsPage.sentimentValue", "4.6 / 5.0")}
            </div>
            <p className="text-xs text-[#22C55E] font-medium mt-1">
              {t("analyticsPage.sentimentSub", "+0.4 post-cascade deployment")}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
