'use client';

import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { architectInfo } from '@/data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(architectInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#0B1335] text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#FDB714]">
                04 / Commissions &amp; Collaboration
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Let&apos;s design spaces that endure.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Available for architectural commissions, BIM leadership, urban masterplanning, and bespoke interior design across Ethiopia and internationally.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${architectInfo.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FDB714] text-[#0A1010] font-semibold text-sm hover:brightness-105 transition"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Kesatebirhan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition"
                >
                  {copied ? <Check className="w-4 h-4 text-[#FDB714]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Email Copied' : architectInfo.email}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <a
                href={`tel:${architectInfo.phone}`}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FDB714]/50 transition flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDB714]/15 text-[#FDB714] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Direct Phone
                  </p>
                  <p className="text-base font-semibold mt-0.5">{architectInfo.phone}</p>
                </div>
              </a>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#483189]/40 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Studio Base
                  </p>
                  <p className="text-base font-semibold mt-0.5">{architectInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
