"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthToggle from "@/components/ui/auth/AuthToggle";
import OtpInput from "@/components/ui/auth/OtpInput";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect } from "react";
import authService from "@/lib/authService";

export default function SignUpPage() {
  const router = useRouter();

  // Step state: "signup" or "otp"
  const [step, setStep] = useState<"signup" | "otp">("signup");

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+44");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Status & Error states for signup
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // OTP states
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpSuccess, setOtpSuccess] = useState<string | null>(null);

  // Cooldown countdown
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // Handle Sign-Up form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }

    if (!agreedToTerms) {
      setErrorMessage("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    // Format phone number with country code
    const cleanPhone = phone.trim().replace(/\s+/g, "");
    const formattedPhone = cleanPhone.startsWith("+")
      ? cleanPhone
      : `${countryCode}${cleanPhone.replace(/^0+/, "")}`;

    setIsSubmitting(true);

    try {
      await authService.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: formattedPhone,
        password: password,
      });

      // Move to OTP verification step
      setStep("otp");
      setOtp("");
      setOtpError(null);
      setOtpSuccess("A 5-digit verification code has been sent to your email.");
      setResendCooldown(60);
    } catch (err: any) {
      console.error("Sign up error:", err);
      const msg =
        err?.data?.error?.[0]?.message ||
        err?.data?.errorMessages?.[0]?.message ||
        err?.data?.message ||
        err?.message ||
        "Failed to create account. Please check your details.";
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle OTP verification
  const handleVerifyOtp = async (codeToVerify?: string) => {
    const finalCode = (codeToVerify || otp).trim();
    if (!finalCode || finalCode.length < 5) {
      setOtpError("Please enter the complete 5-digit verification code.");
      return;
    }

    setIsVerifying(true);
    setOtpError(null);
    setOtpSuccess(null);

    try {
      const response = await authService.verifyOtp({
        email: email.trim().toLowerCase(),
        oneTimeCode: Number(finalCode),
      });

      setOtpSuccess(
        response?.message || "Email verified successfully! Redirecting..."
      );

      // If token is returned, go directly to dashboard, else go to sign-in
      setTimeout(() => {
        if (response?.data?.accessToken) {
          router.push("/dashboard");
        } else {
          router.push("/sign-in?verified=true");
        }
      }, 1200);
    } catch (err: any) {
      console.error("OTP verification error:", err);
      const msg =
        err?.data?.error?.[0]?.message ||
        err?.data?.errorMessages?.[0]?.message ||
        err?.data?.message ||
        err?.message ||
        "Invalid or expired verification code.";
      setOtpError(msg);
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle Resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isResending) return;

    setIsResending(true);
    setOtpError(null);
    setOtpSuccess(null);

    try {
      const response = await authService.resendOtp({
        email: email.trim().toLowerCase(),
      });

      setOtpSuccess(
        response?.message || "A new verification code has been sent to your email."
      );
      setResendCooldown(60);
    } catch (err: any) {
      console.error("Resend OTP error:", err);
      const msg =
        err?.data?.error?.[0]?.message ||
        err?.data?.errorMessages?.[0]?.message ||
        err?.data?.message ||
        err?.message ||
        "Failed to resend code. Please try again.";
      setOtpError(msg);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="w-full">
      {step === "signup" ? (
        <>
          <AuthToggle />

          <h2 className="text-[28px] font-bold text-gray-900 mb-2 leading-snug tracking-tight">
            Create Your Business Account
          </h2>
          <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">
            Join thousands of UK businesses growing with revenue-based financing.
          </p>

          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
                FULL NAME
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  required
                />
              </div>
            </div>

            {/* Business Email */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
                BUSINESS EMAIL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 stroke-[1.5]" />
                </div>
                <input
                  type="email"
                  placeholder="name@company.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] border border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
                PHONE NUMBER
              </label>
              <div className="relative flex">
                <div className="flex items-center justify-center pl-4 pr-2 bg-[#F8FAFC] border border-transparent border-r-gray-200 rounded-l-xl">
                  <span className="text-blue-600 mr-1.5 text-lg leading-none">⚑</span>
                  <span className="text-gray-900 text-sm font-medium">{countryCode}</span>
                </div>
                <input
                  type="tel"
                  placeholder="7123 456 789"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-3 pr-4 py-3 bg-[#F8FAFC] border border-transparent rounded-r-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  required
                />
              </div>
            </div>

            {/* Create Password */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
                CREATE PASSWORD
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-400 stroke-2" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-[#F8FAFC] border border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 stroke-2" />
                  ) : (
                    <Eye className="h-4 w-4 stroke-2" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-semibold text-gray-700 uppercase tracking-wide">
                CONFIRM PASSWORD
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-400 stroke-2" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-[#F8FAFC] border border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-medium tracking-widest"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 stroke-2" />
                  ) : (
                    <Eye className="h-4 w-4 stroke-2" />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-center pt-2 pb-2">
              <input
                id="terms"
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2 cursor-pointer"
                required
              />
              <label
                htmlFor="terms"
                className="ml-3 text-sm text-gray-600 font-medium cursor-pointer"
              >
                I agree to the{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Sign Up</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="text-primary font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </>
      ) : (
        /* STEP 2: OTP Verification */
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setStep("signup")}
            className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 font-medium transition-colors gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Edit Details</span>
          </button>

          <div>
            <h2 className="text-[28px] font-bold text-gray-900 mb-2 leading-snug tracking-tight">
              Verify Your Email
            </h2>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              We&apos;ve sent a 5-digit code to{" "}
              <span className="font-semibold text-gray-800">{email}</span>. Please
              enter it below to activate your account.
            </p>
          </div>

          {otpSuccess && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{otpSuccess}</span>
            </div>
          )}

          {otpError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span>{otpError}</span>
            </div>
          )}

          <div className="space-y-6 pt-2">
            <div className="flex justify-center">
              <OtpInput
                length={5}
                value={otp}
                onChange={setOtp}
                onComplete={(code) => handleVerifyOtp(code)}
                disabled={isVerifying}
              />
            </div>

            <button
              type="button"
              onClick={() => handleVerifyOtp()}
              disabled={isVerifying || otp.length < 5}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify &amp; Continue</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

            {/* Resend Code Section */}
            <div className="text-center pt-2">
              <p className="text-sm text-gray-500">
                Didn&apos;t receive the code?{" "}
                {resendCooldown > 0 ? (
                  <span className="font-semibold text-gray-700">
                    Resend in {resendCooldown}s
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isResending}
                    className="font-semibold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {isResending && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                    <span>Resend Code</span>
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
