"use client";

import {
  BarChart3,
  Brain,
  Cloud,
  GraduationCap,
  LineChart,
  Target,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import {
  aboutSummary,
  aboutStrengths,
  careerGoals,
  aboutCards,
  education,
} from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  Brain,
  LineChart,
  Cloud,
};

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="About Me"
          title="Turning complex data into clear decisions"
          subtitle="Aspiring Data Analyst & Data Scientist actively seeking entry-level opportunities."
        />

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <ScrollReveal>
            <Card className="glass h-full">
              <CardContent className="p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                  <Zap size={20} className="text-primary" />
                  Career Summary
                </h3>
                <p className="text-muted-foreground leading-relaxed">{aboutSummary}</p>

                <h4 className="font-display font-semibold mt-6 mb-3 flex items-center gap-2">
                  <Target size={18} className="text-primary" />
                  Strengths
                </h4>
                <ul className="space-y-2">
                  {aboutStrengths.map((s) => (
                    <li
                      key={s}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">▸</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Card className="glass h-full">
              <CardContent className="p-6 md:p-8">
                <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                  <GraduationCap size={20} className="text-primary" />
                  Education
                </h3>
                <div className="border-l-2 border-primary/30 pl-4">
                  <p className="font-semibold">{education.degree}</p>
                  <p className="text-primary text-sm">{education.field}</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {education.school}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 font-mono">
                    {education.period} · {education.detail}
                  </p>
                </div>

                <h4 className="font-display font-semibold mt-8 mb-3 flex items-center gap-2">
                  <Target size={18} className="text-primary" />
                  Career Goals
                </h4>
                <ul className="space-y-2">
                  {careerGoals.map((g) => (
                    <li
                      key={g}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">▸</span>
                      {g}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {aboutCards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? BarChart3;
            return (
              <ScrollReveal key={card.title} delay={i * 0.08}>
                <Card className="glass h-full group hover:border-primary/40 transition-all hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon size={22} className="text-primary" />
                    </div>
                    <h3 className="font-display font-semibold mb-2">{card.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {card.description}
                    </p>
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
