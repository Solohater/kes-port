'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Download, Cpu } from 'lucide-react';
import {
  architectInfo,
  experienceList,
  educationList,
  softwareSkills,
} from '@/data/portfolioData';

export default function PracticeCV() {
  return (
    <section id="practice" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#483189] dark:text-[#FDB714] mb-2">
              03 / Practice, BIM &amp; Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)]">
              Architect Profile
            </h2>
          </div>

          <a
            href={architectInfo.portfolioPdf}
            download="Kesatebirhan_Gebremedihien_Portfolio_2026.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1335] text-white dark:bg-[#FDB714] dark:text-[#0A1010] text-sm font-semibold hover:opacity-90 transition w-fit"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Portfolio PDF</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 Cols: Monochrome Portrait + Languages & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="relative p-3 rounded-3xl arch-card shadow-lg">
              {/* Architectural corner accents */}
              <div className="absolute top-0 left-0 w-10 h-10 bg-[#0B1335] dark:bg-[#FDB714] rounded-tl-3xl rounded-br-2xl -z-0" />
              <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-200">
                <img
                  src={architectInfo.portrait}
                  alt={architectInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-4 pb-2 px-2">
                <h3 className="font-display text-xl font-bold text-[var(--text)]">
                  {architectInfo.name}
                </h3>
                <p className="text-xs font-mono text-[#483189] dark:text-[#FDB714] mt-0.5">
                  {architectInfo.handle}
                </p>
              </div>
            </div>

            <div className="arch-card rounded-2xl p-5 space-y-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-subtle)] mb-2">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {architectInfo.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-[var(--accent-subtle)] text-[var(--text)] border border-[var(--card-border)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-[var(--card-border)]">
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-subtle)] mb-2">
                  Personal Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {architectInfo.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-[var(--accent-subtle)] text-[var(--text)] border border-[var(--card-border)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 8 Cols: Experience, Education & Software */}
          <div className="lg:col-span-8 space-y-8">
            {/* Experience */}
            <div className="arch-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#0B1335] text-white dark:bg-[#FDB714] dark:text-[#0A1010] flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                  Experience
                </h3>
              </div>

              <div className="space-y-6 border-l-2 border-[#FDB714]/60 pl-5 ml-2">
                {experienceList.map((exp) => (
                  <div key={exp.company + exp.period} className="relative">
                    <span className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-[#FDB714] ring-4 ring-[var(--bg)]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base sm:text-lg font-bold text-[var(--text)]">
                        {exp.role}
                      </h4>
                      <span className="text-xs font-mono text-[#483189] dark:text-[#FDB714]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[var(--text-muted)] mt-0.5">
                      {exp.company}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--text-subtle)] list-disc list-inside">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="arch-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#483189] text-white flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                  Education
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {educationList.map((edu) => (
                  <div
                    key={edu.institution + edu.period}
                    className="p-4 rounded-2xl bg-[var(--accent-subtle)] border border-[var(--card-border)]"
                  >
                    <span className="text-[11px] font-mono text-[#483189] dark:text-[#FDB714]">
                      {edu.period}
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[var(--text)] mt-1">
                      {edu.institution}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                      {edu.degree}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* BIM & Design Software Stack */}
            <div className="arch-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-xl bg-[#0B1335] text-white dark:bg-[#FDB714] dark:text-[#0A1010] flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text)]">
                  BIM, CAD &amp; Visualization Stack
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {softwareSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 rounded-2xl border border-[var(--card-border)] bg-[var(--bg-elevated)] hover:border-[#FDB714]/60 transition-colors"
                  >
                    <p className="font-display font-bold text-sm text-[var(--text)]">
                      {skill.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-subtle)] mt-0.5">
                      {skill.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
