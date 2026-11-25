import { useLanguage } from "@/context/LanguageContext"

export function CivicLogo({ showTagline = false, size = "default", className = "" }) {
  const isCompact = size === "compact"
  const { t } = useLanguage()

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Brand Icon Mark */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className="size-9 rounded-xl bg-gradient-to-br from-[#0D9488] via-[#0F766E] to-[#171717] p-[1px] shadow-xs shadow-[#0D9488]/20">
          <div className="size-full rounded-[11px] bg-[#0A0A0A] flex items-center justify-center relative overflow-hidden border border-[#222222]">
            {/* Subtle civic teal radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(13,148,136,0.25),transparent_70%)]" />

            {/* Custom pulse waveform icon */}
            <svg
              className="size-5 text-[#14B8A6] relative z-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12h3.5l2.5-6 4 13 3-9 2 4h4" />
              <circle cx="19" cy="12" r="1.5" className="fill-[#F59E0B] stroke-[#F59E0B]" />
            </svg>
          </div>
        </div>
        {/* Live status dot */}
        <span className="absolute -bottom-0.5 -right-0.5 flex size-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14B8A6] opacity-75" />
          <span className="relative inline-flex rounded-full size-2.5 bg-[#14B8A6] border-2 border-[#080808]" />
        </span>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
            Civic<span className="text-[#14B8A6]">Pulse</span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40">
            AI
          </span>
        </div>
        {showTagline && !isCompact && (
          <span className="text-[11px] text-[#A1A1AA] mt-1 truncate tracking-tight font-normal">
            {t("brand.tagline", "From Individual Complaints to Intelligent Civic Action")}
          </span>
        )}
      </div>
    </div>
  )
}
