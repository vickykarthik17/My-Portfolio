"use client";

import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { projects } from "@/lib/data";

function hasLink(url?: string) {
  return Boolean(url && url !== "#");
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Projects"
          title="Featured data projects"
          subtitle="Real-world analytics, ML, and cloud engineering work with measurable impact."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const showGithub = hasLink(project.github);
            const showDemo = hasLink(project.demo);

            return (
              <ScrollReveal key={project.title} delay={i * 0.06}>
                <Card className="glass h-full flex flex-col group hover:border-primary/40 transition-all hover:-translate-y-1 overflow-hidden">
                  <div
                    className={`h-36 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid-overlay opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="glass px-4 py-2 rounded-lg">
                        <span className="font-mono text-xs text-foreground/80">
                          {project.metric}
                        </span>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant="glass" className="text-xs">
                        Project {i + 1}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    <ul className="space-y-1 mb-4">
                      {project.highlights.slice(0, 3).map((h) => (
                        <li
                          key={h}
                          className="text-xs text-muted-foreground flex items-center gap-1.5"
                        >
                          <span className="w-1 h-1 rounded-full bg-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {(showGithub || showDemo) && (
                      <div className="flex gap-2 mt-auto">
                        {showGithub && (
                          <Button
                            variant="outline"
                            size="sm"
                            className={showDemo ? "flex-1" : "w-full"}
                            asChild
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github size={14} />
                              Code
                            </a>
                          </Button>
                        )}
                        {showDemo && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className={showGithub ? "flex-1" : "w-full"}
                            asChild
                          >
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink size={14} />
                              Demo
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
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
