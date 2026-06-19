"use client";

import { Award, Cloud, GitBranch } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { certifications } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  GitBranch,
  Cloud,
  Award,
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 md:py-32 px-6 md:px-8 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          tag="Certifications"
          title="Credentials & certifications"
          subtitle="Validated skills from industry-recognized programs and internships."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] ?? Award;
            return (
              <ScrollReveal key={cert.name} delay={i * 0.08}>
                <Card className="glass h-full group hover:border-primary/40 transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon size={26} className="text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-sm leading-snug mb-2">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                    <p className="text-xs font-mono text-primary mt-2">{cert.year}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
