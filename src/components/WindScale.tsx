import { WIND_MAX } from "@/lib/wind";

/** A bar on a 0 to 50 km/h scale. */
export function WindScale({ range: [a, b], now, color = "var(--color-ink)", className = "h-3" }: { range: [number, number]; now?: number; color?: string; className?: string }) {
  const pc = (n: number) => `${(n / WIND_MAX) * 100}%`;
  return (
    <div className={`relative w-full rounded-full bg-ink/10 ${className}`} aria-hidden="true">
      <div className="absolute inset-y-0 rounded-full" style={{ left: pc(a), width: pc(b - a), background: color }} />
      {now !== undefined && <div className="absolute -inset-y-1.5 w-0.5 bg-ripstop" style={{ left: pc(now) }} />}
    </div>
  );
}
