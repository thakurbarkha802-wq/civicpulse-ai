import { Languages } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"

export function LanguageSelector({ className = "" }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center rounded-lg bg-[#0D0D0D] border border-[#222222] p-0.5 select-none ${className}`}
    >
      <div className="flex items-center px-1.5 text-[#71717A]" title="Select Language / भाषा चुनें">
        <Languages className="size-3.5 text-[#14B8A6]" />
      </div>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
          language === "en"
            ? "bg-[#1C1C1C] text-[#F8FAFC] shadow-2xs border border-[#2D2D2D]"
            : "text-[#71717A] hover:text-[#F8FAFC] hover:bg-[#151515]"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={language === "hi"}
        className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
          language === "hi"
            ? "bg-[#0D2926] text-[#2DD4BF] border border-[#0D9488]/40 shadow-2xs font-medium"
            : "text-[#71717A] hover:text-[#14B8A6] hover:bg-[#151515]"
        }`}
      >
        हिन्दी
      </button>
    </div>
  )
}
