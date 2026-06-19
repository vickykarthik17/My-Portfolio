"use client";

import { GitFork, Star, GitCommit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { githubStats, profile } from "@/lib/data";

function ContributionHeatmap() {
  const weeks = 26;
  const days = 7;
  const levels = [0, 1, 2, 3, 4];

  const grid = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const seed = (w * 7 + d) * 13;
      return levels[seed % 5];
    })
  );

  const colors = [
    "bg-secondary",
    "bg-primary/20",
    "bg-primary/40",
    "bg-primary/60",
    "bg-primary",
  ];

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px] min-w-[400px]">
        {grid.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((level, di) => (
              <div
                key={di}
                className={`w-[11px] h-[11px] rounded-sm ${colors[level]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-3 font-mono">
        Contribution activity (placeholder heatmap)
      </p>
    </div>
  );
}

export default function GitHubSection() {
  return (
    <section id="github" className="py-24 md:py-32 px-6 md:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="GitHub & Coding"
          title="Open source & code activity"
          subtitle={`@${githubStats.username} | building data projects and sharing code.`}
        />

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {[
            { label: "Repositories", value: githubStats.repos, icon: GitFork },
            { label: "Stars Earned", value: githubStats.stars, icon: Star },
            { label: "Contributions", value: githubStats.contributions, icon: GitCommit },
          ].map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.06}>
              <Card className="glass">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon size={22} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <ScrollReveal>
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-base">Contribution Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <ContributionHeatmap />
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-base">Language Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {githubStats.languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{lang.name}</span>
                      <span className="text-muted-foreground font-mono text-xs">
                        {lang.percent}%
                      </span>
                    </div>
                    <Progress value={lang.percent} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="lg:col-span-2">
            <Card className="glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Top Repositories</CardTitle>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View GitHub
                  </a>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {githubStats.topRepos.map((repo) => (
                    <div
                      key={repo.name}
                      className="p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-sm text-primary">
                          {repo.name}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Star size={12} />
                          {repo.stars}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {repo.desc}
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {repo.language}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
