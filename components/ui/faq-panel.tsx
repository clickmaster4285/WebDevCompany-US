import * as React from "react";
import { cn } from "@/lib/utils";

type FaqPanelProps = React.ComponentPropsWithRef<"div"> & { open: boolean };

/**
 * Collapsible FAQ answer that is always in the server-rendered HTML.
 *
 * FAQ answers used to be mounted only after a click
 * (`<AnimatePresence>{isOpen && …}</AnimatePresence>`), so crawlers and
 * no-JS visitors got questions without answers while the page's FAQPage
 * JSON-LD claimed them. This keeps the answer in the DOM and collapses it
 * with a CSS grid-rows transition; `inert` keeps a closed answer out of the
 * tab order and accessibility tree.
 *
 * Used as the child of Radix `Accordion.Content forceMount asChild`, the
 * outer element receives Radix's id/role/aria props. Its `hidden` prop is
 * ignored (it would `display: none` the panel), and the transition lives on
 * the inner element because Radix briefly forces `transition-duration: 0s`
 * on the outer element while it measures, which would skip the animation.
 */
export function FaqPanel({ open, className, children, ...props }: FaqPanelProps) {
  const { hidden, ...rest } = props;
  void hidden;
  return (
    <div {...rest} inert={!open} className={className}>
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
