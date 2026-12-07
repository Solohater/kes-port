'use client';

import { motion } from 'framer-motion';
import { designPrinciples, architectInfo } from '@/data/portfolioData';

export default function DesignPrinciples() {
  return (
    <section
      id="principles"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0B1335] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#FDB714] mb-2">
              02 / Kes Creates Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Design Principles
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {architectInfo.brandStory}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {designPrinciples.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FDB714]/50 transition-colors"
            >
              <span className="font-mono text-xs text-[#FDB714]">0{idx + 1}</span>
              <h3 className="font-display text-xl font-bold mt-2 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
