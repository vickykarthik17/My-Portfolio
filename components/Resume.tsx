"use client";

import { Download, FileText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { profile, resumeSummary } from "@/lib/data";

export default function Resume() {
  return (
    <section id="resume" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          tag="Resume"
          title="Professional resume"
          subtitle="ATS-optimized resume highlighting data analytics skills and project experience."
        />

        <ScrollReveal>
          <Card className="glass overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500" />
            <CardContent className="p-8 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl font-bold">{profile.name}</h3>
                  <p className="text-primary font-medium mt-1">
                    {resumeSummary.headline}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {profile.email} · {profile.location}
                  </p>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <Badge className="gap-1">
                    <ShieldCheck size={14} />
                    ATS Optimized
                  </Badge>
                  <Button asChild>
                    <a href={profile.resumeFile} download>
                      <Download size={16} />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </div>

              <div className="border border-border rounded-lg p-6 bg-secondary/30">
                <div className="flex items-center gap-2 mb-4">
                  <FileText size={18} className="text-primary" />
                  <h4 className="font-display font-semibold">Quick Summary</h4>
                </div>
                <ul className="space-y-2">
                  {resumeSummary.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-0.5">✓</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-center">
                {["Python & SQL", "Power BI & Tableau", "AWS & ML"].map((skill) => (
                  <div
                    key={skill}
                    className="p-3 rounded-lg border border-border text-sm text-muted-foreground"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
