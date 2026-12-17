import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface CaseStudyBreadcrumbProps {
  title: string;
}

export function CaseStudyBreadcrumb({ title }: CaseStudyBreadcrumbProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-ink-mute mb-6">
      <Link href="/" prefetch={false} className="hover:text-ink transition-colors">
        Home
      </Link>
      <ChevronRight className="h-3 w-3 text-ink-mute" />
      <Link href="/case-studies" className="hover:text-ink transition-colors">
        Case Studies
      </Link>
      <ChevronRight className="h-3 w-3 text-ink-mute" />
      <span className="text-ink-soft truncate max-w-[18.75rem]">
        {title.split('—')[0].trim()}
      </span>
    </div>
  );
}