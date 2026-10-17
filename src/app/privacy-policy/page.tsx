import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  Database, 
  Trash2, 
  HelpCircle, 
  Mail, 
  Smartphone,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Fawz",
  description: "Official privacy policy and user data handling disclosures for the Fawz mobile application.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function AppPrivacyPolicyPage() {
  const lastUpdated = "October 17, 2026";
  const contactEmail = "support.fawz@gmail.com";
  const appName = "Fawz";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Navigation Bar - Standalone for App Compliance */}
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
                Legal &amp; Privacy Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/support"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-emerald-700 sm:text-sm"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Support</span>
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

      {/* Hero Header */}
      <div className="border-b border-slate-200 bg-linear-to-b from-white to-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-md overflow-hidden bg-white border border-slate-100">
            <img src="/fawz-logo.png" alt="Fawz" className="h-full w-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-800 mb-4">
            <Lock className="h-3.5 w-3.5 text-emerald-700" />
            Official App Store &amp; Play Store Privacy Disclosures
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            This Privacy Policy describes how <strong className="text-slate-900">{appName}</strong> collects, uses, and protects your personal and device data when you download, install, and use our mobile application.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
            <span>Last Updated: <strong className="text-slate-700">{lastUpdated}</strong></span>
            <span>•</span>
            <span>Effective Date: <strong className="text-slate-700">Immediate</strong></span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-8">
          
          {/* Quick Notice Card */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:p-6 text-sm text-blue-900">
            <h3 className="font-semibold text-blue-950 flex items-center gap-2 text-base">
              <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" />
              Our Commitment to Your Privacy
            </h3>
            <p className="mt-2 text-blue-800 leading-relaxed">
              We respect your privacy and are committed to safeguarding your personal information. We do not sell your personal data to third parties. We collect only what is strictly necessary to provide and enhance our application services.
            </p>
          </div>

          {/* Section 1: Information We Collect */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                1
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Information We Collect
              </h2>
            </div>
            
            <div className="mt-5 space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                When you install and use <strong className="text-slate-800">{appName}</strong>, we may collect the following categories of information:
              </p>
              
              <div className="grid gap-3 pt-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                  <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-sm">
                    <Database className="h-4 w-4 text-blue-600" />
                    Information You Provide Directly
                  </h4>
                  <ul className="mt-2 list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Account details (such as your name, email address, and login credentials) if you register an account.</li>
                    <li>User profile preferences and profile data submitted voluntarily.</li>
                    <li>Communications and messages sent directly to our customer support team.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                  <h4 className="font-semibold text-slate-900 flex items-center gap-2 text-sm">
                    <Smartphone className="h-4 w-4 text-blue-600" />
                    Automatically Collected Device Information
                  </h4>
                  <ul className="mt-2 list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Device model, hardware specifications, and operating system version (iOS / Android).</li>
                    <li>Unique anonymous device identifiers and installation instances.</li>
                    <li>Crash reports, system performance diagnostics, and network connection status.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: How We Use Your Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                2
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                How We Use Your Information
              </h2>
            </div>
            
            <div className="mt-5 space-y-3 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>We process collected data exclusively for lawful purposes, including:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>Providing, maintaining, and updating the application features and core functionality.</li>
                <li>Authenticating user sessions and safeguarding account security.</li>
                <li>Diagnosing application crashes, bugs, and performance bottlenecks.</li>
                <li>Responding promptly to your support requests, inquiries, and bug reports.</li>
                <li>Complying with applicable legal obligations and store terms of service.</li>
              </ul>
            </div>
          </section>

          {/* Section 3: Third-Party Services */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                3
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Third-Party Services & SDKs
              </h2>
            </div>
            
            <div className="mt-5 space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                Our app may interface with third-party service providers to facilitate app stability, analytics, or store services. Each provider handles information in compliance with their respective privacy policies:
              </p>
              
              <ul className="grid gap-2.5 sm:grid-cols-2 pt-2">
                <li className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">Google Play Services</span>
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                    Policy <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">Firebase & Crashlytics</span>
                  <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                    Policy <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">Apple App Store Services</span>
                  <a href="https://www.apple.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                    Policy <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">Push Notification Services</span>
                  <span className="text-slate-400">Encrypted tokens</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: User Data Deletion & Rights (Google Play Requirement) */}
          <section className="rounded-2xl border border-red-100 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-red-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 font-bold text-sm">
                <Trash2 className="h-4 w-4" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Account & Data Deletion (User Rights)
              </h2>
            </div>
            
            <div className="mt-5 space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                In compliance with Google Play Store and Apple App Store user data policies, you retain complete rights over your personal data:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong className="text-slate-800">Right to Access:</strong> You can request a copy of the personal data associated with your account.</li>
                <li><strong className="text-slate-800">Right to Rectify:</strong> You can request correction of inaccurate information.</li>
                <li><strong className="text-slate-800">Right to Delete:</strong> You can permanently request deletion of your account and all associated user data at any time.</li>
              </ul>

              <div className="mt-4 rounded-xl border border-red-200 bg-red-50/40 p-4 text-xs sm:text-sm text-slate-700">
                <strong className="text-red-900 block font-semibold mb-1">
                  How to request deletion of your data:
                </strong>
                You can delete your account directly inside the app under <span className="font-medium text-slate-900">Profile &gt; Account Setting &gt; Delete Account</span>, or by submitting an online request on our{" "}
                <Link href="/delete-account" className="font-semibold text-red-600 underline hover:text-red-700">
                  Account &amp; Data Deletion Page
                </Link>{" "}
                or emailing us directly at{" "}
                <a href={`mailto:${contactEmail}?subject=Account%20and%20Data%20Deletion%20Request`} className="font-semibold text-emerald-700 hover:underline">
                  {contactEmail}
                </a>. Requests are processed within 30 days.
              </div>
            </div>
          </section>

          {/* Section 5: Children's Privacy */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                5
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Children&apos;s Privacy
              </h2>
            </div>
            
            <div className="mt-5 space-y-3 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                Our application does not knowingly solicit or collect personally identifiable information from children under the age of 13 (or under 16 in the European Union).
              </p>
              <p>
                If we discover that a child has provided us with personal information without parental consent, we will promptly delete such data from our servers. Parents or guardians who believe their child has submitted personal data may contact us immediately.
              </p>
            </div>
          </section>

          {/* Section 6: Security & Data Retention */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                6
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Data Security &amp; Retention
              </h2>
            </div>
            
            <div className="mt-5 space-y-3 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                We use industry-standard encryption protocols (such as HTTPS/TLS) to secure data in transit between your mobile device and our backend servers.
              </p>
              <p>
                We retain your data only for as long as necessary to fulfill the operational purposes detailed in this policy, unless a longer retention period is mandated by law.
              </p>
            </div>
          </section>

          {/* Section 7: Contact Us */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
                7
              </div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Contact &amp; Questions
              </h2>
            </div>
            
            <div className="mt-5 space-y-3 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                If you have any questions, feedback, or concerns regarding this Privacy Policy, please reach out through our official channels:
              </p>
              
              <div className="mt-4 flex flex-col gap-3 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="block text-xs uppercase font-semibold text-slate-400">Official Support Email</span>
                  <a href={`mailto:${contactEmail}`} className="text-sm sm:text-base font-semibold text-blue-600 hover:underline">
                    {contactEmail}
                  </a>
                </div>
                <Link
                  href="/support"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-blue-700 transition"
                >
                  Visit Support Center
                  <ChevronRight className="h-4 w-4" />
                </Link>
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
