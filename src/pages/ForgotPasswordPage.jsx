import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Mail,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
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
    <div className="min-h-screen w-full bg-[#050505] text-[#F8FAFC] flex flex-col justify-between p-4 sm:p-6 md:p-8 antialiased selection:bg-[#0D9488]/30">
      {/* Top Header Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <CivicLogo showTagline={false} />
        <LanguageSelector />
      </header>

      {/* Center Card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <div className="bg-[#101010] border border-[#222222] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-1.5 text-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0D2926] border border-[#0D9488]/40 text-[#2DD4BF] text-[11px] font-semibold mb-1">
              <ShieldCheck className="size-3.5" />
              <span>{t("auth.recoveryBadge", "Credential Recovery")}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {t("auth.forgotTitle", "Reset Password")}
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              {t("auth.forgotSubtitle", "Enter your registered email address and we will provide reset instructions.")}
            </p>
          </div>

          {submitted ? (
            <div className="space-y-5 text-center py-2">
              <div className="size-12 rounded-full bg-[#0E2316] text-[#22C55E] border border-[#22C55E]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="size-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  {t("auth.instructionsDispatched", "Reset Link Sent")}
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {message}
                </p>
              </div>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 w-full h-10 rounded-lg bg-[#171717] hover:bg-[#202020] border border-[#292929] text-xs font-semibold text-[#F8FAFC] transition-colors"
              >
                <ArrowLeft className="size-4" />
                <span>{t("auth.returnToLogin", "Return to Sign In")}</span>
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="p-3 rounded-lg bg-[#251010] border border-[#EF4444]/40 flex items-start gap-2.5 text-xs text-[#FCA5A5]">
                  <AlertCircle className="size-4 shrink-0 text-[#EF4444] mt-0.5" />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#A1A1AA] block">
                    {t("auth.emailLabel", "Registered Email Address")}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#71717A]" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@civicpulse.org"
                      className="pl-9 h-10 bg-[#171717] border-[#292929] text-xs text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[#0D9488]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold gap-2 transition-all shadow-md"
                >
                  {loading ? (
                    <span>{t("auth.sendingInstructions", "Sending Request...")}</span>
                  ) : (
                    <>
                      <span>{t("auth.sendResetLinkBtn", "Send Reset Link")}</span>
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="pt-2 text-center text-xs text-[#A1A1AA] border-t border-[#1C1C1C]">
                <Link to="/login" className="inline-flex items-center gap-1.5 text-[#14B8A6] font-semibold hover:underline">
                  <ArrowLeft className="size-3.5" />
                  <span>{t("auth.returnToLogin", "Return to Sign In")}</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-2 text-center text-xs text-[#71717A]">
        CivicPulse AI • {t("brand.tagline", "From Individual Complaints to Intelligent Civic Action")}
      </footer>
    </div>
  )
}
