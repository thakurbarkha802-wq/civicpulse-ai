import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Mail,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  KeyRound,
  ShieldAlert,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CivicLogo } from "@/components/layout/CivicLogo"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { useAuth } from "@/context/AuthContext"
import { useLanguage } from "@/context/LanguageContext"

export function ForgotPasswordPage() {
  const { forgotPassword } = useAuth()
  const { t } = useLanguage()

  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!email.trim() || !email.includes("@")) {
      setError(t("auth.errEmailValid", "A valid email address is required."))
      return
    }

    setLoading(true)
    try {
      const res = await forgotPassword(email)
      setSubmitted(true)
      setMessage(res.message || t("auth.resetSuccessMsg", "Password reset instructions have been dispatched."))
    } catch (err) {
      setError(err.message || t("auth.errResetFailed", "Could not request password reset."))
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
              <span>{t("auth.recoveryBadge", "Credential Recovery")}</span>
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

            {/* Brand Narrative */}
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#121212] border border-[#1F1F1F] text-[11px] font-medium text-[#A1A1AA]">
                <ShieldCheck className="size-3.5 text-[#14B8A6]" />
                <span>Account Security Protocol</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
                  Municipal Identity &amp; Access Recovery
                </h1>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-md">
                  CivicPulse protects municipal access credentials with strict zero-trust standards. Verification tokens are dispatched directly to registered agency or resident email addresses.
                </p>
              </div>

              {/* Security Highlights */}
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#0D2926]/70 text-[#2DD4BF] border border-[#0D9488]/20 shrink-0 mt-0.5">
                    <KeyRound className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Encrypted Reset Tokens</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Time-delimited single-use recovery links protect citizen accounts from unauthorized takeover attempts.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0D0D0D] border border-[#1C1C1C] flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#1F1608]/70 text-[#FBBF24] border border-[#F59E0B]/20 shrink-0 mt-0.5">
                    <ShieldAlert className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-semibold text-[#F8FAFC]">Municipal Staff Protocol</h4>
                    <p className="text-[11px] text-[#71717A] leading-relaxed">
                      Municipal officers and administrators can also request emergency credential overrides through their department IT leads.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Product Metadata */}
            <div className="relative z-10 pt-5 mt-6 border-t border-[#1C1C1C] flex items-center justify-between text-[11px] text-[#71717A]">
              <span>Access Recovery Standard</span>
              <span className="font-mono text-[#A1A1AA]">v1.0.0</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#080808]">
            <div className="w-full max-w-md mx-auto space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {t("auth.forgotTitle", "Reset Password")}
                </h2>
                <p className="text-xs text-[#A1A1AA]">
                  {t(
                    "auth.forgotSubtitle",
                    "Enter your registered email address and we will provide reset instructions."
                  )}
                </p>
              </div>

              {submitted ? (
                <div className="space-y-5 text-center py-4 bg-[#0D1814] border border-[#0D9488]/30 rounded-2xl p-6">
                  <div className="size-12 rounded-full bg-[#0E2316] text-[#22C55E] border border-[#22C55E]/30 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="size-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-semibold text-[#F8FAFC]">
                      {t("auth.instructionsDispatched", "Reset Link Sent")}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      {message}
                    </p>
                  </div>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-[#171717] hover:bg-[#202020] border border-[#292929] text-xs font-semibold text-[#F8FAFC] transition-colors mt-2 cursor-pointer"
                  >
                    <ArrowLeft className="size-4" />
                    <span>{t("auth.returnToLogin", "Return to Sign In")}</span>
                  </Link>
                </div>
              ) : (
                <>
                  {/* Error Banner */}
                  {error && (
                    <div className="p-3 rounded-lg bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5]">
                      <AlertCircle className="size-4 shrink-0 text-[#EF4444] mt-0.5" />
                      <span className="leading-relaxed">{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#A1A1AA] block">
                        {t("auth.emailLabel", "Registered Email Address")} *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="citizen@civicpulse.org"
                          className="pl-9 h-10 bg-[#121212] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-colors"
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full h-10 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all shadow-md mt-2 cursor-pointer"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="size-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>{t("auth.sendingInstructions", "Sending Request...")}</span>
                        </span>
                      ) : (
                        <>
                          <span>{t("auth.sendResetLinkBtn", "Send Reset Link")}</span>
                          <ArrowRight className="size-4" />
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="pt-3 text-center text-xs text-[#A1A1AA] border-t border-[#1C1C1C]">
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-1.5 text-[#14B8A6] font-semibold hover:underline"
                    >
                      <ArrowLeft className="size-3.5" />
                      <span>{t("auth.returnToLogin", "Return to Sign In")}</span>
                    </Link>
                  </div>
                </>
              )}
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
