"use client";

import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/ScrollReveal";

interface SectionHeadingProps {
  tag: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ tag, title, subtitle }: SectionHeadingProps) {
  return (
    <ScrollReveal className="mb-12 md:mb-16 text-center max-w-2xl mx-auto">
      <Badge variant="glass" className="mb-4 font-mono text-xs tracking-wider">
        {tag}
      </Badge>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
