// components/ui/SectionHeader.tsx
import React from 'react';


interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  className?: string; // Allow custom className overrides}
}

export function SectionHeader({ badge, title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={`section-hero ${className}`}>
      {badge && (
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface-1 px-3 py-1 text-xs font-medium uppercase tracking-wider text-ink">
          <span className="text-violet">✨</span> {badge}
        </div>
      )}
      <h1 className="text-5xl font-bold tracking-tight text-ink md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-lg text-lg text-ink-mute">
        {subtitle}
      </p>
    </div>
  );
}