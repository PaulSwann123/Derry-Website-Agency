type P = { className?: string };
export const ArrowRight = ({ className = "size-4" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Check = ({ className = "size-4" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Dash = ({ className = "size-4" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M4.5 8h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
export const Plus = ({ className = "size-4" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
export const Menu = ({ className = "size-5" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
export const Close = ({ className = "size-5" }: P) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
