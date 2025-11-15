import React from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: { icon?: React.ReactNode; text: string };
  children?: React.ReactNode; // for actions
  className?: string; // allow minor layout overrides
  centered?: boolean;
}

/**
 * Shared hero section for all non-home pages.
 * Provides consistent background, spacing, and decorative ambient elements.
 */
export function PageHero({
  title,
  subtitle,
  badge,
  children,
  className,
  centered = true,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-primary text-primary-foreground",
        "py-16 md:py-24",
        className
      )}
    >
      {/* Decorative blurred circles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[28rem] h-[28rem] bg-primary-foreground/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="relative z-10 container mx-auto px-6">
        <div className={cn("max-w-4xl", centered ? "mx-auto text-center" : "")}>
          {badge && (
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2 mb-6 text-sm font-medium tracking-wide">
              {badge.icon && <span className="w-5 h-5 flex items-center justify-center">{badge.icon}</span>}
              <span>{badge.text}</span>
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-2xl/relaxed opacity-90 mb-8 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
          {children && <div className={cn("flex flex-col sm:flex-row gap-4", centered ? "justify-center" : "")}>{children}</div>}
        </div>
      </div>
    </section>
  );
}

export default PageHero;