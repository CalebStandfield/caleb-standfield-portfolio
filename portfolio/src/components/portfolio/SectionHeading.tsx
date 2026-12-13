import type { PortfolioStage } from "./portfolio.types";

interface SectionHeadingProps {
  title: string;
  description?: string;
  systemAnchor: PortfolioStage;
}

export function SectionHeading({
  title,
  description,
  systemAnchor,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl" data-system-anchor={systemAnchor}>
      <h2 className="font-heading text-3xl font-semibold tracking-[-0.03em] text-ink-text sm:text-4xl xl:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-line sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
