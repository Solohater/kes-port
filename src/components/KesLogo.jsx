export default function KesLogo({ className = 'w-8 h-8', showWordmark = false, wordmarkClass = '' }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Kes Creates Logo"
      >
        {/* Left vertical rounded bar */}
        <rect x="10" y="10" width="38" height="80" rx="8" fill="currentColor" />
        {/* Top-right teardrop / rounded-K upper arm */}
        <path
          d="M56 18C56 13.5817 59.5817 10 64 10H72C82.4934 10 91 18.5066 91 29C91 39.4934 82.4934 48 72 48H62C58.6863 48 56 45.3137 56 42V18Z"
          fill="currentColor"
        />
        {/* Bottom-right rounded square */}
        <rect x="56" y="54" width="35" height="36" rx="8" fill="currentColor" />
      </svg>
      {showWordmark && (
        <span className={`font-display font-bold tracking-tight text-lg ${wordmarkClass}`}>
          Kes Creates
        </span>
      )}
    </div>
  );
}
