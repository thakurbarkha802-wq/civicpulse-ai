import { Outlet } from "react-router-dom"
import { Sparkles } from "lucide-react"
import { Sidebar } from "./Sidebar"
import { TopNav } from "./TopNav"
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"

export function AppLayout() {
  const { isDemoMode } = useAuth()
  const { t } = useLanguage()

  return (
    <div className="flex h-screen w-full bg-[#050505] text-[#F8FAFC] overflow-hidden antialiased">
      {/* Desktop Persistent Command Sidebar */}
      <div className="hidden md:flex shrink-0 h-full w-72 z-30">
        <Sidebar className="w-full" />
      </div>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-[#050505] relative">
        {/* Top Navigation Bar */}
        <TopNav />

        {/* Demo Mode Notice Banner (Subtle floating warning strip) */}
        {isDemoMode && (
          <div className="bg-[#0E0C06]/90 backdrop-blur-xs border-b border-[#F59E0B]/20 px-4 sm:px-6 py-1.5 flex items-center justify-between text-[11px] text-[#FBBF24] shrink-0 select-none transition-all">
            <div className="flex items-center gap-2">
              <Sparkles className="size-3.5 text-[#F59E0B] shrink-0" />
              <span>
                <strong className="font-semibold">{t("auth.demoModeActive", "Demo Mode Active")}:</strong>{" "}
                <span className="text-[#FDE68A]">{t("auth.demoBannerText", "Authenticated with local simulation profile. Real municipal backend is offline.")}</span>
              </span>
            </div>
            <span className="hidden sm:inline-block text-[10px] uppercase font-mono font-medium tracking-wider bg-[#221808] text-[#F59E0B] px-2 py-0.5 rounded border border-[#F59E0B]/30">
              Evaluation Sandbox
            </span>
          </div>
        )}

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 bg-[#050505] [scrollbar-width:thin] [scrollbar-color:#1F1F1F_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#1F1F1F] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent outline-none">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
