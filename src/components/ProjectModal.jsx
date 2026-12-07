'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { projects } from '@/data/portfolioData';

export default function ProjectModal({ project, onClose, onSelectProject }) {
  const [activeTab, setActiveTab] = useState('renders');
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setActiveTab('renders');
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasDrawings = project.drawings && project.drawings.length > 0;
  const activeGallery =
    activeTab === 'drawings' && hasDrawings ? project.drawings : project.renders;
  const currentImage = activeGallery[imageIndex] || activeGallery[0];

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#070B19]/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-6xl bg-[var(--bg-elevated)] border border-[var(--card-border)] rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top Breadcrumb Bar */}
          <div className="px-5 sm:px-8 py-4 border-b border-[var(--card-border)] flex items-center justify-between gap-4 bg-[var(--bg-elevated)] shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Selected Works</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-[#0B1335] text-white font-mono text-xs tracking-wider">
                {project.number} / {project.title.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg border border-[var(--card-border)] text-[var(--text-muted)] hover:text-[var(--text)]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto p-5 sm:p-8 space-y-8">
            {/* Title & Subtitle */}
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text)] tracking-tight">
                {project.title}
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-muted)] mt-1">
                {project.subtitle}
              </p>
            </div>

            {/* 4-Column Architectural Metadata Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--card-border)] rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[var(--card-border)]">
              <div className="p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-subtle)]">
                  Location
                </p>
                <p className="text-sm font-semibold text-[var(--text)] mt-1">
                  {project.location}
                </p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-subtle)]">
                  Typology
                </p>
                <p className="text-sm font-semibold text-[var(--text)] mt-1">
                  {project.category}
                </p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-subtle)]">
                  Role
                </p>
                <p className="text-sm font-semibold text-[var(--text)] mt-1">
                  {project.role}
                </p>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-subtle)]">
                  Tools
                </p>
                <p className="text-sm font-semibold text-[var(--text)] mt-1">
                  {project.tools.join(', ')}
                </p>
              </div>
            </div>

            {/* Split Showcase: Main Image + Blueprint / Concept Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Cols: Active Render / Drawing Viewer */}
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex rounded-xl p-1 bg-[var(--accent-subtle)] border border-[var(--card-border)]">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('renders');
                        setImageIndex(0);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        activeTab === 'renders'
                          ? 'bg-[#0B1335] text-white dark:bg-[#FDB714] dark:text-[#0A1010]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>3D Renders ({project.renders.length})</span>
                    </button>
                    {hasDrawings && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('drawings');
                          setImageIndex(0);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          activeTab === 'drawings'
                            ? 'bg-[#0B1335] text-white dark:bg-[#FDB714] dark:text-[#0A1010]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Plans &amp; Concept ({project.drawings.length})</span>
                      </button>
                    )}
                  </div>

                  <span className="text-xs font-mono text-[var(--text-subtle)]">
                    {imageIndex + 1} / {activeGallery.length}
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-[var(--card-border)] bg-[#0B1335]">
                  <img
                    src={currentImage.src}
                    alt={currentImage.caption}
                    className="w-full h-auto max-h-[520px] object-contain mx-auto"
                  />
                  {activeGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setImageIndex(
                            (imageIndex - 1 + activeGallery.length) % activeGallery.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0A1010]/60 text-white hover:bg-[#FDB714] hover:text-[#0A1010] flex items-center justify-center transition"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setImageIndex((imageIndex + 1) % activeGallery.length)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0A1010]/60 text-white hover:bg-[#FDB714] hover:text-[#0A1010] flex items-center justify-center transition"
                        aria-label="Next slide"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] font-medium">
                  {currentImage.caption}
                </p>

                {/* Thumbnails */}
                {activeGallery.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {activeGallery.map((item, i) => (
                      <button
                        key={item.src + i}
                        type="button"
                        onClick={() => setImageIndex(i)}
                        className={`shrink-0 w-24 aspect-video rounded-lg overflow-hidden border-2 transition ${
                          i === imageIndex
                            ? 'border-[#FDB714]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right 4 Cols: Blueprint Concept & Design Principles Panel */}
              <div className="lg:col-span-4 rounded-2xl bg-[#0B1335] text-white p-6 space-y-6 border border-white/10">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#FDB714] text-xs font-mono uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>Architectural Concept</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mt-2">
                    {project.conceptTitle}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Key Design Principles
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {project.principles.map((pr, idx) => (
                      <div
                        key={pr}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm"
                      >
                        <span className="font-mono text-[#FDB714]">0{idx + 1}</span>
                        <span>{pr}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="pt-6 border-t border-[var(--card-border)] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  Prev: <strong className="text-[var(--text)]">{prevProject.title}</strong>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition"
              >
                <span>
                  Next: <strong className="text-[var(--text)]">{nextProject.title}</strong>
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
