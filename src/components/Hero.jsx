'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin, Compass } from 'lucide-react';
import { architectInfo } from '@/data/portfolioData';

export default function Hero({ onSelectFeatured }) {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[var(--card-border)] shadow-2xl">
          {/* Left Panel: Deep Kes Blue (#0B1335) Architectural Statement */}
          <div className="lg:col-span-6 bg-[#0B1335] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative">
            {/* Subtle CAD Hairline Crosshairs */}
            <div className="pointer-events-none absolute top-6 right-6 text-white/20 font-mono text-[10px] tracking-widest uppercase">
              + 09°01&apos;N 38°44&apos;E
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono tracking-wider uppercase text-[#FDB714]"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Architectural Portfolio · 2026</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]"
              >
                {architectInfo.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg font-medium text-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1"
              >
                <span>{architectInfo.title}</span>
                <span className="text-white/30">·</span>
                <span className="inline-flex items-center gap-1.5 text-slate-300 text-sm">
                  <MapPin className="w-3.5 h-3.5 text-[#FDB714]" />
                  {architectInfo.location}
                </span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
              >
                {architectInfo.bio}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FDB714] text-[#0A1010] font-semibold text-sm hover:brightness-105 transition shadow-lg"
              >
                <span>Explore Selected Works</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={architectInfo.portfolioPdf}
                download="Kesatebirhan_Gebremedihien_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 text-white font-medium text-sm hover:bg-white/10 transition"
              >
                <Download className="w-4 h-4" />
                <span>Download Portfolio PDF</span>
              </a>
            </motion.div>
          </div>

          {/* Right Panel: Crisp Alabaster / Blueprint Featured Render */}
          <div className="lg:col-span-6 bg-[var(--bg-elevated)] p-6 sm:p-10 flex flex-col justify-between relative">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[var(--text-subtle)] mb-4">
              <span>Featured Commission</span>
              <span>Scale 1:100 · Selected Works</span>
            </div>

            <button
              type="button"
              onClick={onSelectFeatured}
              className="group relative block w-full text-left rounded-2xl overflow-hidden border border-[var(--card-border)] shadow-md focus:outline-none"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1335]">
                <img
                  src="/portfolio-pages/page-07.jpg"
                  alt="Tower Of Peace — South Ethiopia Regional State"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-4 sm:p-5 bg-[var(--bg-elevated)] flex items-center justify-between gap-4 border-t border-[var(--card-border)]">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#483189] dark:text-[#FDB714]">
                    01 / Tower Of Peace
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[var(--text)] mt-0.5">
                    SERS Regional Office &amp; Residential Complex
                  </p>
                </div>
                <span className="shrink-0 w-9 h-9 rounded-full border border-[var(--card-border)] flex items-center justify-center group-hover:bg-[#0B1335] group-hover:text-white dark:group-hover:bg-[#FDB714] dark:group-hover:text-[#0A1010] transition-colors">
                  <ArrowDownRight className="w-4 h-4" />
                </span>
              </div>
            </button>

            {/* Quick Architectural Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-[var(--card-border)]">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">13</p>
                <p className="text-xs text-[var(--text-subtle)] mt-0.5">Selected Works</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">BIM</p>
                <p className="text-xs text-[var(--text-subtle)] mt-0.5">Design Team Lead</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">2026</p>
                <p className="text-xs text-[var(--text-subtle)] mt-0.5">Monograph Edition</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
