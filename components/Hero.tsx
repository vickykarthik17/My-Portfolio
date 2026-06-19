"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  FolderOpen,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TypeWriter from "@/components/TypeWriter";
import AnimatedCounter from "@/components/AnimatedCounter";
import { profile, heroStats } from "@/lib/data";

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid-overlay opacity-30" />
      <motion.div
        className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-6 md:px-8 overflow-hidden"
    >
      <AnimatedBackground />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div className="order-last lg:order-none">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-6"
            >
              <Badge variant="glass" className="font-mono text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 animate-pulse" />
                Open to opportunities
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin size={12} />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]"
            >
              {profile.name.split(" ").slice(0, 2).join(" ")}
              <br />
              <span className="text-gradient-primary">
                {profile.name.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 h-8 md:h-10"
            >
              <span className="text-lg md:text-xl text-muted-foreground">
                I&apos;m a{" "}
              </span>
              <TypeWriter
                words={profile.roles}
                className="text-lg md:text-xl font-medium text-primary"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              {profile.tagline}. Building data pipelines, dashboards, and ML
              models that drive real business decisions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button onClick={() => scrollTo("projects")} size="lg">
                <FolderOpen size={18} />
                View Projects
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={profile.resumeFile} download>
                  <Download size={18} />
                  Download Resume
                </a>
              </Button>
              <Button variant="glass" size="lg" onClick={() => scrollTo("contact")}>
                <Mail size={18} />
                Contact Me
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center mx-auto lg:mx-0 order-first lg:order-none mb-8 lg:mb-0"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 blur-xl opacity-40 animate-pulse" />
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden ring-2 ring-primary/40 shadow-xl shadow-primary/20 bg-card">
                <Image
                  src={profile.profileImage}
                  alt={`${profile.name} professional portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 192px, 224px"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <motion.div
                className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 glass px-3 py-1.5 rounded-full text-xs font-mono text-primary border border-primary/20"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Data Analyst
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-5 text-center hover:border-primary/30 transition-colors group"
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-primary group-hover:scale-105 transition-transform">
                {stat.isText ? (
                  stat.text
                ) : (
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                )}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
        aria-label="Scroll down"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
