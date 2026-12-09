/** Decorative floating dots. Deterministic positions (no hydration mismatch); pure CSS animation. */
export function Particles({ count = 14 }: { count?: number }) {
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            animationDelay: `${-((i * 1.7) % 9)}s`,
            animationDuration: `${8 + ((i * 3) % 7)}s`,
            ["--s" as string]: `${0.35 + ((i * 7) % 10) / 14}rem`,
            ["--dx" as string]: `${((i % 5) - 2) * 1.5}rem`,
          }}
        />
      ))}
    </div>
  );
}
