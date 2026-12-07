// components/case-study/CaseStudyOverview.tsx
interface CaseStudyOverviewProps {
  description: string;
  label?: string;
}

export function CaseStudyOverview({ description, label = "Overview" }: CaseStudyOverviewProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-mute">
        {label}
      </h2>
      <p className="text-ink-soft leading-relaxed text-base lg:text-lg">
        {description}
      </p>
    </section>
  );
}