import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCheck2,
  Users2,
  LockKeyhole,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CivicLogo } from "@/components/layout/CivicLogo"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"

export function RegisterPage() {
  const { register } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError(t("auth.errNameRequired", "Full name is required."))
      return
    }
    if (!email.trim() || !email.includes("@")) {
      setError(t("auth.errEmailValid", "A valid email address is required."))
      return
    }
    if (!password || password.length < 6) {
      setError(t("auth.errPassMin", "Password must be at least 6 characters."))
      return
    }
    if (password !== confirmPassword) {
      setError(t("auth.errPassMatch", "Passwords do not match."))
      return
    }

    setLoading(true)
    try {
      // Role is guaranteed Citizen. Phone is not submitted per backend contract constraints.
      await register({ name, email, password })
      navigate("/citizen", { replace: true })
    } catch (err) {
      setError(err.message || t("auth.errRegisterFailed", "Registration failed."))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#F8FAFC] flex flex-col justify-between antialiased selection:bg-[#0D9488]/30 overflow-x-hidden">
      {/* Top Header Bar */}
      <header className="w-full border-b border-[#1A1A1A] bg-[#050505]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
          <CivicLogo showTagline={false} />
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D2926] border border-[#0D9488]/30 text-[#2DD4BF] text-[11px] font-semibold">
              <ShieldCheck className="size-3.5 text-[#14B8A6]" />
              <span>{t("auth.citizenPortalReg", "Citizen Public Registration")}</span>
            </span>
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* Main Split-Screen Section */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 rounded-2xl sm:rounded-3xl border border-[#1F1F1F] bg-[#080808] overflow-hidden shadow-2xl">
          {/* Left Brand Identity Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1C1C1C] bg-[#0A0A0A] relative overflow-hidden">
            {/* Ambient civic-network pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#14B8A6_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -top-24 -left-24 size-80 bg-[#0D9488]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Brand Content */}
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#121212] border border-[#1F1F1F] text-[11px] font-medium text-[#A1A1AA]">
                <ShieldCheck className="size-3.5 text-[#14B8A6]" />
                <span>Resident Engagement Gateway</span>
              </div>

              <div className="space-y-2.5 max-w-lg">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] leading-snug">
                  Direct Municipal Engagement <br className="hidden sm:inline" />
                  <span className="text-[#14B8A6]">&amp; Verified Field Action</span>
                </h1>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  Submit infrastructure issues, follow real-time field triage, and inspect verified photographic evidence of completed repairs.
                </p>
              </div>

              {/* Engagement Highlights */}
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#0D2926]/70 text-[#2DD4BF] border border-[#0D9488]/20 shrink-0 mt-0.5">
                    <FileCheck2 className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Transparent Ticket Tracking</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Follow every stage from submission to officer assignment, SLA monitoring, and final closure.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#141F1A]/70 text-[#14B8A6] border border-[#14B8A6]/20 shrink-0 mt-0.5">
                    <Users2 className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Verified Repair Evidence</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Inspect timestamped before-and-after photographs verified by municipal officers before cases close.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#140E06] border border-[#F59E0B]/20 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#241707] text-[#FBBF24] border border-[#F59E0B]/30 shrink-0 mt-0.5">
                    <LockKeyhole className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#FDE68A]">Municipal Policy Notice</h4>
                    <p className="text-[11px] text-[#D97706] leading-relaxed">
                      {t(
                        "auth.citizenOnlyNotice",
                        "Notice: Only citizen accounts may self-register publicly. Municipal Officer and Admin accounts are provisioned exclusively by municipal administration."
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Product Metadata */}
            <div className="relative z-10 pt-5 mt-6 border-t border-[#1C1C1C] flex items-center justify-between text-[11px] text-[#71717A]">
              <span>Resident Grievance Protocol</span>
              <span className="font-mono text-[#A1A1AA]">v1.0.0</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#080808]">
            <div className="w-full max-w-md mx-auto space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {t("auth.registerTitle", "Create Citizen Account")}
                </h2>
                <p className="text-xs text-[#A1A1AA]">
                  {t(
                    "auth.registerSubtitle",
                    "Register to submit grievances, track field progress, and view verified repair evidence."
                  )}
                </p>
              </div>

              {/* Error Banner */}
              {error && (
                <div className="p-3 rounded-lg bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5]">
                  <AlertCircle className="size-4 shrink-0 text-[#EF4444] mt-0.5" />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#A1A1AA] block">
                    {t("auth.fullNameLabel", "Full Name")} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="pl-9 h-10 bg-[#121212] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-colors"
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#A1A1AA] block">
                    {t("auth.emailLabel", "Email Address")} *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="citizen@example.com"
                      className="pl-9 h-10 bg-[#121212] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-colors"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#A1A1AA] block">
                    {t("auth.passwordLabel", "Password")} * (Min 6 characters)
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pl-9 pr-10 h-10 bg-[#121212] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-colors"
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#A1A1AA] transition-colors cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#A1A1AA] block">
                    {t("auth.confirmPasswordLabel", "Confirm Password")} *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pl-9 h-10 bg-[#121212] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-colors"
                      autoComplete="new-password"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all shadow-md mt-4 cursor-pointer"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="size-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t("auth.creatingAccount", "Registering Account...")}</span>
                    </span>
                  ) : (
                    <>
                      <span>{t("auth.registerBtn", "Register as Citizen")}</span>
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
              </form>

              {/* Already have account link */}
              <div className="pt-3 text-center text-xs text-[#A1A1AA] border-t border-[#1C1C1C]">
                <span>{t("auth.alreadyRegisteredPrompt", "Already registered?")} </span>
                <Link to="/login" className="text-[#14B8A6] font-semibold hover:underline">
                  {t("auth.signInLink", "Sign in to your account")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#1A1A1A] bg-[#050505] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-[#71717A]">
          CivicPulse AI • {t("brand.tagline", "From Individual Complaints to Intelligent Civic Action")}
        </div>
      </footer>
    </div>
  )
}
