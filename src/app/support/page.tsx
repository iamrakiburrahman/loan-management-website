import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  HelpCircle, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  Trash2, 
  ChevronRight, 
  AlertCircle,
  FileQuestion,
  RefreshCw,
  Clock,
  Send
} from "lucide-react";

export const metadata: Metadata = {
  title: "Support & Help Center | Fawz",
  description: "Official support center, troubleshooting guides, FAQs, and account deletion requests for Fawz app.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function AppSupportPage() {
  const contactEmail = "support.fawz@gmail.com";
  const appName = "Fawz";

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
              <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                {appName}
              </span>
              <span className="block text-xs font-medium text-slate-500">
                Support &amp; Customer Care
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
              href="/delete-account"
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 sm:text-sm"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete Account</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="border-b border-slate-200 bg-linear-to-b from-white to-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center sm:text-left">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-md overflow-hidden bg-white border border-slate-100">
            <img src="/fawz-logo.png" alt="Fawz" className="h-full w-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-800 mb-4">
            <MessageSquare className="h-3.5 w-3.5 text-emerald-700" />
            App Support &amp; Knowledge Base
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            How can we help you?
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg max-w-2xl">
            Welcome to the official support center for <strong className="text-slate-900">{appName}</strong>. Find answers to common questions, get assistance with your account, or contact our support team directly.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-blue-400 hover:shadow-sm transition"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Email Us</span>
                <span className="block text-sm font-semibold text-slate-800 truncate">{contactEmail}</span>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Clock className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Response Time</span>
                <span className="block text-sm font-semibold text-slate-800">Within 24–48 Hours</span>
              </div>
            </div>

            <a
              href="#data-deletion"
              className="flex items-center gap-3 rounded-xl border border-red-200 bg-white p-4 shadow-xs hover:border-red-400 hover:shadow-sm transition"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                <Trash2 className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold uppercase tracking-wider text-red-400">User Rights</span>
                <span className="block text-sm font-semibold text-slate-800">Account &amp; Data Deletion</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="space-y-10">

          {/* Frequently Asked Questions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <FileQuestion className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <h3 className="font-semibold text-slate-900 text-base">
                  How do I reset my password or access my account?
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Open the app, navigate to the Login screen, and tap &ldquo;Forgot Password&rdquo;. Enter the email address associated with your account, and we will send you a secure verification link to set a new password.
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <h3 className="font-semibold text-slate-900 text-base">
                  The app is crashing or freezing on startup. What should I do?
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  First, check if an update is available on Google Play or the App Store. If you are already on the latest version, try clearing the app cache (Settings &gt; Apps &gt; {appName} &gt; Clear Cache) or reinstalling the application. If the problem persists, please email our support team with your device model and OS version.
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <h3 className="font-semibold text-slate-900 text-base">
                  How do I update my profile details?
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Go to the Profile or Settings tab within the app, select &ldquo;Edit Profile&rdquo;, update your desired fields, and tap &ldquo;Save&rdquo;.
                </p>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                <h3 className="font-semibold text-slate-900 text-base">
                  How can I report a bug or suggest a feature?
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  We appreciate your feedback! You can email us directly at{" "}
                  <a href={`mailto:${contactEmail}?subject=App%20Feedback%20or%20Bug%20Report`} className="text-blue-600 font-semibold hover:underline">
                    {contactEmail}
                  </a>{" "}
                  with screenshots or steps to reproduce the issue.
                </p>
              </div>
            </div>
          </section>

          {/* Account & Data Deletion Section (Required by Google Play) */}
          <section id="data-deletion" className="scroll-mt-20 rounded-2xl border border-red-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-red-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
                <Trash2 className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  Request Account &amp; Data Deletion
                </h2>
                <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">
                  Google Play &amp; App Store Compliance Disclosures
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                In compliance with Google Play&apos;s User Data policy on account and data deletion, users have the right to request the permanent deletion of their account and all associated personal data stored on our servers.
              </p>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-semibold text-slate-900 text-sm mb-2">
                  What happens when your account is deleted:
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-600">
                  <li>Your user profile, email address, and personal identifier records will be permanently removed.</li>
                  <li>Any activity records, saved preferences, or data tied directly to your user identifier will be purged from our active databases.</li>
                  <li>Non-identifiable anonymized operational logs (such as error logs) may be retained for security and legal reporting compliance as permitted by law.</li>
                </ul>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50/50 p-5">
                <h3 className="font-semibold text-red-950 text-sm sm:text-base mb-2">
                  How to submit an Account / Data Deletion request:
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-red-900">
                  <li>
                    <strong>From inside the Fawz app:</strong> Open <span className="font-semibold">{appName}</span> &gt; Navigate to <strong>Profile</strong> &gt; Select <strong>&ldquo;Account Setting&rdquo;</strong> &gt; Tap <strong>&ldquo;Delete Account&rdquo;</strong> &gt; Confirm deletion.
                  </li>
                  <li>
                    <strong>Via web / email request:</strong> Submit your request on our online deletion portal or email us directly.
                  </li>
                </ol>

                <div className="mt-4 overflow-hidden rounded-xl border border-red-200 bg-white p-2">
                  <Link href="/delete-account" className="block group">
                    <img
                      src="/fawz-delete-guide.png"
                      alt="Fawz Account Deletion Visual Walkthrough"
                      className="w-full h-auto max-h-48 object-cover object-top rounded-lg transition duration-200 group-hover:opacity-90"
                    />
                    <div className="pt-2 pb-1 text-center text-xs font-semibold text-red-700 group-hover:underline">
                      View full visual walkthrough &amp; submit web deletion request &rarr;
                    </div>
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/delete-account"
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-red-700 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                    Open Account Deletion Page
                  </Link>
                  <a
                    href={`mailto:${contactEmail}?subject=Account%20and%20Data%20Deletion%20Request&body=Hello%20Support%20Team%2C%0A%0APlease%20permanently%20delete%20my%20account%20and%20all%20associated%20personal%20data.%0A%0AAccount%20Email%3A%20%0AApp%20Name%3A%20${encodeURIComponent(appName)}%0A%0AThank%20you.`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                  >
                    <Mail className="h-4 w-4" />
                    Submit via Email
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Support Form / Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <Send className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Still need help? Contact Us
              </h2>
            </div>

            <div className="mt-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our support team is ready to assist you with any questions or technical issues regarding <strong className="text-slate-800">{appName}</strong>.
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Direct Support Inquiries</span>
                  <a href={`mailto:${contactEmail}`} className="text-base sm:text-lg font-bold text-emerald-700 hover:underline">
                    {contactEmail}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Please include your device type (iOS/Android) and app version for faster resolution.
                  </p>
                </div>
                <a
                  href={`mailto:${contactEmail}?subject=Support%20Request%20-%20${encodeURIComponent(appName)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-emerald-800 transition"
                >
                  <Mail className="h-4 w-4" />
                  Email Support Team
                </a>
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
