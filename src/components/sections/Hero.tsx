"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ArrowRight, Download, GraduationCap, Sparkles, ArrowDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NeuralCanvas } from "@/components/ui/NeuralCanvas";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const floatChip = {
  hidden: { opacity: 0, scale: 0.9, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24 md:pt-36 md:pb-28">

      {/* Full-bleed aurora neural canvas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <NeuralCanvas className="opacity-100" />
      </div>

      {/* Edge vignette for text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 45%, transparent 25%, var(--background) 100%)",
        }}
      />

      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-[0.28] dark:opacity-[0.12]"
      />

      {/* Extra deep-blue glow at top center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/[0.06] blur-[120px] -z-10 dark:bg-primary/[0.09] motion-safe:animate-aurora motion-reduce:animate-none"
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Status badge */}
          <motion.div variants={item} className="mb-8 flex justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm dark:bg-primary/10 dark:border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for Internships
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="mb-7 font-display text-5xl font-bold leading-[1.06] tracking-tight text-foreground md:text-7xl lg:text-[5.75rem]"
          >
            Building{" "}
            <span className="text-gradient">AI</span>
            <br />
            <span className="text-foreground/90">&amp; Software</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={item}
            className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Hi, I&apos;m{" "}
            <strong className="font-semibold text-foreground">{personal.name}</strong>.
            An AI engineering student focused on creating scalable software that
            bridges machine learning with intuitive design.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              size="lg"
              render={<Link href="#projects" />}
              nativeButton={false}
              className="group h-12 rounded-full bg-primary px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_8px_32px_-4px_rgba(79,114,255,0.55)] dark:hover:shadow-[0_8px_36px_-4px_rgba(79,114,255,0.50)]"
            >
              View Work
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              render={
                <a href={personal.contact.resume} target="_blank" rel="noopener noreferrer" />
              }
              nativeButton={false}
              className="h-12 rounded-full border-border/70 bg-background/60 px-7 text-sm font-semibold backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:border-primary/40"
            >
              <Download className="mr-2 h-4 w-4" /> Resume
            </Button>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/60 text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface hover:text-foreground"
                aria-label="GitHub"
              >
                <FaGithub className="h-[18px] w-[18px]" />
              </a>
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/60 text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface hover:text-foreground"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-[18px] w-[18px]" />
              </a>
            </div>
          </motion.div>

          {/* Info chips */}
          <motion.div
            variants={item}
            className="mt-14 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.div
              variants={floatChip}
              className="glass-panel inline-flex items-center gap-2.5 rounded-2xl px-5 py-3 shadow-lg shadow-black/5 dark:shadow-black/30 motion-safe:animate-float motion-reduce:animate-none"
            >
              <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
              <div className="text-left">
                <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Education</p>
                <p className="text-sm font-semibold text-foreground">{personal.education.degree}</p>
              </div>
            </motion.div>

            <motion.div
              variants={floatChip}
              className="glass-panel inline-flex items-center gap-2.5 rounded-2xl px-5 py-3 shadow-lg shadow-black/5 dark:shadow-black/30 motion-safe:animate-float-slow motion-reduce:animate-none"
              style={{ animationDelay: "-4s" }}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-accent" />
              <div className="text-left">
                <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Role</p>
                <p className="text-sm font-semibold text-foreground">AI Engineering Student</p>
              </div>
            </motion.div>

            <motion.div
              variants={floatChip}
              className="glass-panel inline-flex items-center gap-2.5 rounded-2xl px-5 py-3 shadow-lg shadow-black/5 dark:shadow-black/30 motion-safe:animate-float motion-reduce:animate-none"
              style={{ animationDelay: "-8s" }}
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div className="text-left">
                <p className="font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Status</p>
                <p className="text-sm font-semibold text-foreground">{personal.education.timeline}</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-16 hidden justify-center md:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="focus-ring group flex flex-col items-center gap-2 rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] opacity-60 group-hover:opacity-100 transition-opacity">Scroll</span>
            <div className="flex h-8 w-5 items-start justify-center rounded-full border border-border/60 pt-1.5 group-hover:border-primary/40 transition-colors">
              <ArrowDown className="h-3 w-3 motion-safe:animate-bounce" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
