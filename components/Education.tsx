"use client";

import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          tag="Education"
          title="Academic foundation"
          subtitle="Strong computer science background with focus on data science and analytics."
        />

        <ScrollReveal>
          <Card className="glass">
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 flex items-center justify-center shrink-0">
                  <GraduationCap size={32} className="text-primary" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display text-xl font-bold">
                      {education.degree}
                    </h3>
                    <Badge variant="default">{education.field}</Badge>
                  </div>
                  <p className="text-muted-foreground">{education.school}</p>

                  <div className="mt-6 relative">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <div className="w-px h-8 bg-border" />
                        <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20" />
                      </div>
                      <div className="space-y-6">
                        <div>
                          <p className="font-mono text-xs text-muted-foreground">
                            {education.period.split(" - ")[0]}
                          </p>
                          <p className="text-sm">Enrolled</p>
                        </div>
                        <div>
                          <p className="font-mono text-xs text-primary">
                            {education.period.split(" - ")[1]}
                          </p>
                          <p className="text-sm font-medium">Graduated</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {education.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
