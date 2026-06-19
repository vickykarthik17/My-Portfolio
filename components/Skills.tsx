"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Brain,
  Code2,
  Database,
  PieChart,
  Server,
  Wrench,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Database,
  PieChart,
  Brain,
  Server,
  Wrench,
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setValue(level), delay);
    return () => clearTimeout(timer);
  }, [level, delay]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span>{name}</span>
        <span className="text-muted-foreground font-mono text-xs">{level}%</span>
      </div>
      <Progress value={value} />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Skills"
          title="Technical expertise across the data stack"
          subtitle="Proficiency across programming, analytics, visualization, ML, and cloud tools."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, ci) => {
            const Icon = iconMap[cat.icon] ?? BarChart3;
            return (
              <ScrollReveal key={cat.title} delay={ci * 0.06}>
                <Card className="glass h-full hover:border-primary/30 transition-colors">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon size={20} className="text-primary" />
                      </div>
                      <CardTitle className="text-lg">{cat.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {cat.skills.map((skill, si) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={ci * 100 + si * 80}
                      />
                    ))}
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
