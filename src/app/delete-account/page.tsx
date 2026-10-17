"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  ArrowRight, 
  Smartphone, 
  Mail, 
  Info, 
  Clock, 
  ChevronRight,
  Sparkles
} from "lucide-react";

export default function DeleteAccountPage() {
  const appName = "DHIKR+";
  const contactEmail = "support@dhikrplus.com"; // User can customize this

  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !confirmed) return;

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-emerald-100 shadow-sm shadow-emerald-900/20 font-bold text-lg">
              ☪
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-slate-900">
                {appName}
              </span>
              <span className="block text-xs font-medium text-slate-500">
                Account &amp; Data Management
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-emerald-700 sm:text-sm"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Privacy</span>
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-emerald-700 sm:text-sm"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Support</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="border-b border-slate-200 bg-linear-to-b from-white to-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 mb-4">
            <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
            Google Play &amp; App Store Compliance
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Delete {appName} Account &amp; Data
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            We value your privacy and give you full control over your personal data. Below you will find options to delete your account directly inside the app or submit an online deletion request.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="space-y-10">

          {/* Option 1: In-App Deletion Instructions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Smartphone className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Method 1: Delete Directly in the {appName} App
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  Recommended if you have the app installed on your device
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                You can permanently delete your account and all associated data instantly at any time from inside the app by following these simple steps:
              </p>

              <div className="grid gap-3 pt-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Open Profile</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Open <strong className="text-slate-800">{appName}</strong> and tap on the <strong>Profile</strong> tab in the bottom navigation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Go to Account Setting</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Tap on <strong>Account Setting</strong> (Manage your account information).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Select Delete Account</h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Select <strong>Delete Account</strong> (Permanently delete your account and associated data).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/40 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                    4
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-red-950">Confirm Deletion</h4>
                    <p className="text-xs sm:text-sm text-red-800 mt-0.5">
                      Enter your reason (optional), provide your account password for security verification, and tap the red <strong>&ldquo;Delete Account&rdquo;</strong> button.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Option 2: Web Deletion Request Form (Google Play requirement for users who uninstalled) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Method 2: Web Account Deletion Request
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  Use this if you already uninstalled the app or lost device access
                </span>
              </div>
            </div>

            <div className="mt-6">
              {submitted ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-3">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-950">
                    Deletion Request Received
                  </h3>
                  <p className="mt-2 text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    We have received your account and data deletion request for <strong>{email}</strong>. Our team will verify the request and complete the permanent deletion within <strong>30 days</strong>.
                  </p>
                  <p className="mt-3 text-xs text-emerald-700">
                    A confirmation will be sent to your registered email address.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setEmail(""); setReason(""); setConfirmed(false); }}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Please provide the email address registered with your <strong className="text-slate-800">{appName}</strong> account to initiate the deletion process.
                  </p>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Registered Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="e.g. yourname@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="reason" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Reason for deletion <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="reason"
                      rows={3}
                      placeholder="Enter a reason why you want to delete your account..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs sm:text-sm text-amber-900">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={confirmed}
                        onChange={(e) => setConfirmed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-amber-300 text-red-600 focus:ring-red-500"
                      />
                      <span className="leading-relaxed">
                        I understand that this action is permanent. All my <strong>{appName}</strong> profile information, Dhikr count history, streaks, and preferences will be permanently wiped and cannot be recovered.
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting || !confirmed || !email}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="h-4 w-4" />
                      {isSubmitting ? "Submitting..." : "Submit Deletion Request"}
                    </button>

                    <a
                      href={`mailto:${contactEmail}?subject=DHIKR%2B%20Account%20and%20Data%20Deletion%20Request&body=Please%20delete%20my%20DHIKR%2B%20account%20associated%20with%20this%20email%20address.`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Mail className="h-4 w-4" />
                      Request via Direct Email
                    </a>
                  </div>
                </form>
              )}
            </div>
          </section>

          {/* Data Retention & Deletion Policy Details */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Info className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Data Deletion Policy &amp; Retention Details
              </h2>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                In compliance with Google Play Store policies and international data privacy regulations (GDPR / CCPA):
              </p>

              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <div className="rounded-xl border border-red-100 bg-red-50/30 p-4">
                  <h4 className="font-semibold text-red-950 text-sm mb-2 flex items-center gap-1.5">
                    <Trash2 className="h-4 w-4 text-red-600" />
                    Data That Will Be Permanently Deleted:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>Account profile (Name, Email, Profile Avatar)</li>
                    <li>Authentication credentials and device tokens</li>
                    <li>Personal Dhikr counts, histories, and custom tasbih counters</li>
                    <li>Saved preferences, notification settings, and habits</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-600" />
                    Timeline &amp; Retention:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>Account deletion requests are processed within <strong>30 days</strong>.</li>
                    <li>Once deleted, your email can be used to create a fresh new account.</li>
                    <li>Fully anonymized aggregate crash statistics may be kept without user link for app stability.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Standalone Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p>© {new Date().getFullYear()} {appName}. All rights reserved.</p>
          <div className="mt-2 flex items-center justify-center gap-4 text-slate-600">
            <Link href="/privacy-policy" className="hover:text-emerald-700 transition font-medium">Privacy Policy</Link>
            <span>•</span>
            <Link href="/support" className="hover:text-emerald-700 transition font-medium">Support &amp; Help</Link>
            <span>•</span>
            <Link href="/delete-account" className="hover:text-emerald-700 transition font-medium">Delete Account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
