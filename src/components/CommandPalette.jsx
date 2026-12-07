'use client';

import { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { projects } from '@/data/portfolioData';

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('toggle');
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.conceptTitle.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070B19]/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={() => onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[var(--bg-elevated)] border border-[var(--card-border)] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--card-border)]">
          <Search className="w-4 h-4 text-[var(--text-subtle)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, locations, or typologies..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onClose()}
            className="p-1 text-[var(--text-subtle)] hover:text-[var(--text)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {matches.length === 0 ? (
            <p className="text-center text-sm text-[var(--text-subtle)] py-8">
              No matching commissions found.
            </p>
          ) : (
            matches.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  onSelectProject(project);
                  onClose();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[var(--accent-subtle)] flex items-center justify-between gap-3 transition"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">
                    <span className="font-mono text-xs text-[#483189] dark:text-[#FDB714] mr-2">
                      {project.number}
                    </span>
                    {project.title}
                  </p>
                  <p className="text-xs text-[var(--text-subtle)]">
                    {project.category} · {project.location}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-subtle)] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
