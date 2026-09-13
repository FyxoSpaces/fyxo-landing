export function ArrowRight() {
  return (
    <svg width="17" height="10" viewBox="0 0 17 10" fill="none" aria-hidden="true">
      <path d="M0 5h15M11 1l4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowLeft() {
  return (
    <svg width="15" height="9" viewBox="0 0 15 9" fill="none" aria-hidden="true">
      <path d="M15 4.5H1M5 1L1 4.5 5 8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="11"
      height="7"
      viewBox="0 0 11 7"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1l4.5 4.5L10 1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
