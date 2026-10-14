"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <Section id="support" className="bg-white py-16 md:py-20 relative overflow-hidden scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-gray-100 rounded-3xl p-10 md:p-16 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(0,0,0,0.015)]"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 mb-4 inline-block">
            24/7 UK Support &amp; Capital Advisory
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] tracking-tight mb-4">
            Need Support or Ready to Grow?
          </h2>
          <p className="text-gray-500 max-w-xl text-sm md:text-base mb-8 leading-relaxed font-normal">
            Have questions about terms or need guidance? Our London team is always on standby to support your journey.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/apply">
              <button className="bg-primary text-white hover:bg-primary/95 font-semibold text-base px-8 py-3.5 rounded-xl transition-all duration-200 shadow-[0_4px_12px_rgba(0,71,207,0.15)] active:scale-97 cursor-pointer">
                Apply Now
              </button>
            </Link>
            <Link href="/contact">
              <button className="border border-gray-200 text-gray-700 hover:text-gray-900 hover:border-gray-300 bg-white font-semibold text-base px-8 py-3.5 rounded-xl transition-all duration-200 active:scale-98 cursor-pointer shadow-xs">
                Contact Support
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
