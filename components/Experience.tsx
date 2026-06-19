"use client";

import { Briefcase, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          tag="Experience"
          title="Internships & hands-on work"
          subtitle="Python development, financial data pipelines, ML modelling, and AWS ETL across three internships."
        />

        <div className="relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <ScrollReveal key={`${exp.role}-${exp.org}`} delay={i * 0.1}>
                <div className="relative pl-12 md:pl-16">
                  <div className="absolute left-2.5 md:left-4 top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />

                  <Card className="glass hover:border-primary/30 transition-colors">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Briefcase size={16} className="text-primary" />
                            <h3 className="font-display font-semibold text-lg">
                              {exp.role}
                            </h3>
                          </div>
                          <p className="text-primary text-sm font-medium">{exp.org}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {exp.location}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <Badge variant="outline" className="font-mono text-xs">
                            {exp.period}
                          </Badge>
                          {"link" in exp && exp.link && (
                            <Button variant="ghost" size="sm" className="h-8 text-xs" asChild>
                              <a
                                href={exp.link}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink size={12} />
                                View work
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {exp.points.map((point) => (
                          <li
                            key={point}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="text-primary mt-1 shrink-0">▸</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
