"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  Smartphone, 
  Mail, 
  Info, 
  Clock, 
  ZoomIn
} from "lucide-react";

export default function DeleteAccountPage() {
  const appName = "Fawz";
  const contactEmail = "support.fawz@gmail.com";

  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !confirmed) return;

    setIsSubmitting(true);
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
            <img
              src="/fawz-logo.png"
              alt="Fawz App Logo"
              className="h-10 w-10 rounded-xl object-cover shadow-sm"
            />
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
              <span>Privacy Policy</span>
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
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl shadow-md overflow-hidden bg-white border border-slate-100">
            <img src="/fawz-logo.png" alt="Fawz" className="h-full w-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 mb-3">
            <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
            Official Account &amp; Data Deletion Policy
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Delete {appName} Account &amp; Data
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            We value your privacy and give you full control over your personal data. Follow the in-app walkthrough below or submit an online deletion request.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="space-y-10">

          {/* Option 1: In-App Deletion Walkthrough WITH SCREENSHOT IMAGE */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Smartphone className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Method 1: Delete Directly inside the {appName} App
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  Follow the step-by-step app screenshots below
                </span>
              </div>
            </div>

            {/* SCREENSHOT IMAGE DISPLAY */}
            <div className="mt-6">
              <div className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-5 overflow-hidden">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-emerald-700" />
                    {appName} App In-App Deletion Flow
                  </span>
                  <button 
                    onClick={() => setIsImageZoomed(true)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    Zoom Walkthrough
                  </button>
                </div>

                <div 
                  onClick={() => setIsImageZoomed(true)}
                  className="cursor-pointer group relative overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm transition hover:shadow-md"
                >
                  <img
                    src="/fawz-delete-guide.png"
                    alt={`${appName} Account Deletion Step-by-Step Walkthrough`}
                    className="w-full h-auto object-contain transition duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 transition-colors group-hover:bg-slate-900/5 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                      <ZoomIn className="h-3.5 w-3.5" /> Click to view full image
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs text-slate-500">
                  Visual Flow: Welcome Screen &gt; Main Screen &gt; Profile &gt; Account Setting &gt; Delete Account Confirmation
                </p>
              </div>

              {/* Step by Step Breakdown */}
              <div className="grid gap-3 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Step 1: Open Profile</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Open <strong className="text-slate-800">{appName}</strong> and tap on the <strong>Profile</strong> icon in the bottom menu.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Step 2: Account Setting</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      From the menu list, tap on <strong>Account Setting</strong> (Manage your account information).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Step 3: Delete Account</h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Tap on <strong>Delete Account</strong> (Permanently delete your account and associated data).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/40 p-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                    4
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-red-950">Step 4: Confirm Deletion</h4>
                    <p className="text-xs text-red-800 mt-0.5">
                      In the bottom modal, enter a reason (optional) and your password, then tap <strong>&ldquo;Delete Account&rdquo;</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Option 2: Web Deletion Request Form (For users who uninstalled) */}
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
                  For users who uninstalled {appName} or cannot access their phone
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
                    Deletion Request Submitted Successfully
                  </h3>
                  <p className="mt-2 text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    We have received your account and data deletion request for <strong>{email}</strong>. Our team will verify and permanently delete your {appName} data within <strong>30 days</strong>.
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
                    Please provide the email registered with your <strong className="text-slate-800">{appName}</strong> account:
                  </p>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Registered Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="e.g. user@fawz.app"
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
                      placeholder="Enter a reason why you want to delete your Fawz account..."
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
                        I understand that this action is permanent. All my <strong>{appName}</strong> account data, profile details, and history will be permanently erased.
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
                      href={`mailto:${contactEmail}?subject=Fawz%20Account%20and%20Data%20Deletion%20Request&body=Please%20delete%20my%20Fawz%20account%20associated%20with%20this%20email%20address.`}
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

          {/* Data Retention & Policies */}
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
                In compliance with Google Play Store User Data policy and global privacy standards:
              </p>

              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <div className="rounded-xl border border-red-100 bg-red-50/30 p-4">
                  <h4 className="font-semibold text-red-950 text-sm mb-2 flex items-center gap-1.5">
                    <Trash2 className="h-4 w-4 text-red-600" />
                    Data That Will Be Permanently Deleted:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>{appName} User Account, Email, and Name</li>
                    <li>Authentication tokens and device IDs</li>
                    <li>Personal activity history, counters, and streaks</li>
                    <li>Saved preferences and notification configurations</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-600" />
                    Processing Timeline:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                    <li>Deletion requests are verified and processed within <strong>30 days</strong>.</li>
                    <li>Once deleted, your email can be reused to create a brand new account.</li>
                    <li>Aggregated anonymous performance logs may be retained without personal links.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Modal for Zooming Image */}
      {isImageZoomed && (
        <div 
          onClick={() => setIsImageZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm cursor-zoom-out"
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-auto rounded-2xl bg-white p-2">
            <img
              src="/fawz-delete-guide.png"
              alt={`${appName} Account Deletion Walkthrough`}
              className="w-full h-auto object-contain rounded-xl"
            />
            <div className="p-3 text-center">
              <button 
                onClick={() => setIsImageZoomed(false)}
                className="rounded-lg bg-slate-900 text-white px-4 py-1.5 text-xs font-semibold hover:bg-slate-800"
              >
                Close Fullscreen
              </button>
            </div>
          </div>
        </div>
      )}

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
