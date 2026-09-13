import type { PracticeId } from "@/content/practices";

// Width of each lockup in sprite units; all share a height of 142.
const widths = { fyxo: 700, design: 1326, build: 1178, connect: 1463 };
const labels = {
  fyxo: "Fyxo",
  design: "Fyxo Design",
  build: "Fyxo Build",
  connect: "Fyxo Connect",
};

/** The Fyxo mark and wordmark, optionally followed by a practice name. */
export function Lockup({
  word,
  className,
}: {
  word?: PracticeId;
  className?: string;
}) {
  const key = word ?? "fyxo";

  return (
    <svg
      className={className}
      viewBox={`0 0 ${widths[key]} 142`}
      role="img"
      aria-label={labels[key]}
    >
      <use href="#fx-spiral" />
      <use href="#fx-fyxo" />
      {word && <use href={`#fx-w-${word}`} />}
    </svg>
  );
}
