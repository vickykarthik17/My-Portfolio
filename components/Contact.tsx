"use client";

import { useState } from "react";
import { Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { profile } from "@/lib/data";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) {
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `[Portfolio] ${subject}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const result = await response.json();
      const isSuccess = result.success === true || result.success === "true";

      if (!isSuccess) {
        setStatus("error");
        if (String(result.message).toLowerCase().includes("activation")) {
          setFeedback(
            `One-time setup needed: check ${profile.email} for the FormSubmit activation email and click the link. Then try again.`
          );
        } else {
          setFeedback(
            result.message ||
              `Failed to send. Please email me directly at ${profile.email}.`
          );
        }
        return;
      }

      setStatus("success");
      setFeedback("Message sent successfully! I'll get back to you soon.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback(
        `Could not send message. Please email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-8 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          tag="Contact"
          title="Let's connect"
          subtitle="Interested in hiring or collaborating? Send a message and it goes straight to my inbox."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <ScrollReveal className="lg:col-span-2">
            <Card className="glass h-full">
              <CardContent className="p-6 md:p-8">
                <h3 className="font-display font-semibold text-lg mb-6">
                  Get in touch
                </h3>

                <div className="space-y-5">
                  {[
                    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
                    { icon: MapPin, label: "Location", value: profile.location },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-8">
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`mailto:${profile.email}`} aria-label="Email">
                      <Mail size={18} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-3">
            <Card className="glass">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        autoComplete="name"
                        required
                        disabled={status === "loading"}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@email.com"
                        autoComplete="email"
                        required
                        disabled={status === "loading"}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Job opportunity / Collaboration"
                      autoComplete="off"
                      required
                      disabled={status === "loading"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about the opportunity..."
                      autoComplete="off"
                      required
                      disabled={status === "loading"}
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </Button>

                  {feedback && (
                    <p
                      className={`text-sm ${
                        status === "success" ? "text-emerald-500" : "text-rose-500"
                      }`}
                    >
                      {feedback}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
