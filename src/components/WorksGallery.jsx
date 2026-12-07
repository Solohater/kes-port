'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, MapPin } from 'lucide-react';
import { categories, projects } from '@/data/portfolioData';

export default function WorksGallery({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCount = (cat) =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  return (
    <section id="works" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#483189] dark:text-[#FDB714] mb-2">
              01 / Selected Works (2024 — 2026)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)]">
              Architectural &amp; Interior Monograph
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-md">
            Click any commission to inspect full 3D visualizations, Revit/AutoCAD technical drawings, and spatial concepts.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                  isActive
                    ? 'bg-[#0B1335] text-white border-[#0B1335] dark:bg-[#FDB714] dark:text-[#0A1010] dark:border-[#FDB714] shadow-sm'
                    : 'bg-[var(--card-bg)] text-[var(--text-muted)] border-[var(--card-border)] hover:border-[var(--card-border-hover)] hover:text-[var(--text)]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-[#0A1010]/15 dark:text-[#0A1010]'
                      : 'bg-[var(--accent-subtle)] text-[var(--text-subtle)]'
                  }`}
                >
                  {getCount(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => {
            const isFeaturedWide = activeCategory === 'All' && idx === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.25 }}
                onClick={() => onSelectProject(project)}
                className={`group cursor-pointer arch-card rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl ${
                  isFeaturedWide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    className={`relative overflow-hidden bg-[#0B1335] ${
                      isFeaturedWide ? 'aspect-[16/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1010]/70 via-transparent to-transparent opacity-80" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0B1335]/85 backdrop-blur-md text-white font-mono text-[11px] tracking-wider border border-white/15">
                        {project.number} / {project.category.toUpperCase()}
                      </span>
                      {project.drawings.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDB714]/95 text-[#0A1010] font-mono text-[10px] font-semibold">
                          <Layers className="w-3 h-3" />
                          CAD / BIM
                        </span>
                      )}
                    </div>

                    {/* Bottom Concept Overlay */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                      <p className="text-xs font-mono tracking-wide text-slate-200">
                        Concept: {project.conceptTitle}
                      </p>
                      <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center group-hover:bg-[#FDB714] group-hover:text-[#0A1010] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-xl font-bold text-[var(--text)] group-hover:text-[#483189] dark:group-hover:text-[#FDB714] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--card-border)] flex items-center justify-between gap-2 text-xs text-[var(--text-subtle)]">
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#483189] dark:text-[#FDB714]" />
                    <span className="truncate">{project.location}</span>
                  </span>
                  <span className="font-mono shrink-0">{project.year}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
