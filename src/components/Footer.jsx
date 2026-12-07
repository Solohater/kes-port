import KesLogo from '@/components/KesLogo';
import { architectInfo } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[var(--card-border)]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-subtle)]">
        <div className="flex items-center gap-3 text-[var(--text)]">
          <KesLogo className="w-6 h-6" showWordmark />
        </div>
        <p>
          &copy; {new Date().getFullYear()} {architectInfo.name} ({architectInfo.brandName}). All rights reserved.
        </p>
        <p className="font-mono text-xs">{architectInfo.location}</p>
      </div>
    </footer>
  );
}
