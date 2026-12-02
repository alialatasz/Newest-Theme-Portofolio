import React from "react";

interface BrutalCardProps {
  children: React.ReactNode;
  className?: string;
  elevation?: "sm" | "md" | "lg";
}

/**
 * Standardized Neo-Brutalist surface card enforcing uniform border & hard shadow tokens.
 */
export function BrutalCard({ children, className = "", elevation = "md" }: BrutalCardProps) {
  const shadowClass =
    elevation === "sm" ? "shadow-brutal-sm" : elevation === "lg" ? "shadow-brutal-lg" : "shadow-brutal-md";

  return (
    <div className={`border-3 border-neo-border bg-neo-card ${shadowClass} ${className}`}>
      {children}
    </div>
  );
}

interface BrutalSectionHeaderProps {
  tag: string;
  title: string;
  badge: string;
  badgeColor?: string;
}

/**
 * Standardized two-sided boxed header bar used across Services and Credentials sections.
 */
export function BrutalSectionHeader({
  tag,
  title,
  badge,
  badgeColor = "var(--accent-pop)",
}: BrutalSectionHeaderProps) {
  return (
    <BrutalCard className="p-6 mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <span className="font-mono text-xs font-bold uppercase opacity-70">{tag}</span>
        <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight">{title}</h2>
      </div>
      <span
        className="font-mono font-bold text-xs px-3 py-1 border-2 border-neo-border text-neo-black shadow-brutal-sm shrink-0"
        style={{ backgroundColor: badgeColor }}
      >
        {badge}
      </span>
    </BrutalCard>
  );
}
