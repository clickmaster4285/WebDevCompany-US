import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import type { Comparison } from "@/data/comparisons";
import { CompareHero } from "./CompareHero";
import { ExpertVerdict } from "./ExpertVerdict";
import { DecisionSnapshot } from "./DecisionSnapshot";
import { CompareTable } from "./CompareTable";
import { CompareSectionRenderer } from "./CompareSectionRenderer";
import { CompareCTA } from "./CompareCTA";
import { CompareTableOfContents } from "./CompareTableOfContents";
import { RelatedPages } from "@/components/seo/RelatedPages";
import { serviceLinksForComparison } from "@/lib/related";

type CompareDetailPageProps = {
  comparison: Comparison;
};

export function CompareDetailPage({
  comparison,
}: CompareDetailPageProps) {
  const page = comparison.page.completePageCopy;

  const leftOption =
    comparison.title.split(" vs ")[0] || comparison.title;

  const rightOption =
    comparison.title.split(" vs ")[1] || "Alternative";

  const finalCTASection = page.sections.find(
    (section: any) => section.primaryCTA
  );

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />

      <CompareHero comparison={comparison} />

      <ExpertVerdict
        content={page.featuredAnswerBlock?.content}
        topic={comparison.title}
      />

      <DecisionSnapshot
        leftOption={leftOption}
        rightOption={rightOption}
        topic={comparison.title}
      />

      <section className="layout-container px-4 py-10 sm:px-6 sm:py-12 md:px-18">
  <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          {/* Sticky TOC */}
          <CompareTableOfContents sections={page.sections} />

          {/* Main Content */}
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
            <CompareTable
              title="Comparison Matrix"
              subtitle="A criteria-by-criteria view of both options."
              table={
                page.sections.find(
                  (section: any) => section.table
                )?.table
              }
            />

            {page.sections.map((section: any, index: number) => (
              <CompareSectionRenderer
                key={`${section.heading}-${index}`}
                section={section}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* CTA OUTSIDE GRID */}
        <div className="mt-10">
          <CompareCTA
            title="Need help choosing the right platform?"
            description="Tell us what your site needs to do — lead with content, lead with commerce, or both — and we'll recommend the right platform honestly."
            primaryCTA={
              finalCTASection?.primaryCTA ||
              "Get a recommendation"
            }
            secondaryCTA={
              finalCTASection?.secondaryCTA ||
              "Explore technologies"
            }
          />
        </div>
      </section>

      <RelatedPages
        heading="Related services"
        links={serviceLinksForComparison(comparison.slug)}
      />

      <Footer />
    </main>
  );
}
