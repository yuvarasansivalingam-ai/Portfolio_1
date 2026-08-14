"use client";

import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";

export function About() {
  const { personal } = portfolioData;

  return (
    <SectionWrapper id="about" className="bg-surface/20">
      <div className="grid gap-16 md:grid-cols-2 lg:gap-28 items-center">

        {/* Left: text column */}
        <div className="relative">
          {/* Accent rule */}
          <div
            aria-hidden="true"
            className="absolute top-2 -left-6 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:block"
          />

          <SectionHeader title="About Me" eyebrow="Who I am" />

          <div className="space-y-5 text-[1.05rem] leading-[1.78] text-muted-foreground">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              My journey in technology started with a simple fascination for
              how things work under the hood. Today, that curiosity has
              evolved into a focused pursuit of Artificial Intelligence at{" "}
              <strong className="font-semibold text-foreground">
                {personal.education.institution}
              </strong>
              .
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              I don&apos;t just train models; I build the infrastructure
              around them. I believe the true value of AI is realized only
              when it is integrated into reliable, accessible, and
              beautifully designed software.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Currently, my focus is on mastering full-stack development
              while deepening my understanding of machine learning
              architectures. Whether it&apos;s crafting a seamless user
              interface with React or designing a scalable backend to serve
              predictions, I approach every problem with an engineering
              mindset and an eye for design.
            </motion.p>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-3 gap-4"
          >
            {[
              { value: "2+", label: "Projects" },
              { value: "4+", label: "Certificates" },
              { value: "1", label: "Hackathon Award" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="group rounded-2xl border border-border/50 bg-background/60 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-surface/60"
              >
                <p className="font-display text-2xl font-bold text-gradient">{value}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm group"
        >
          {/* Glow behind photo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-accent/10 to-secondary-accent/15 blur-2xl opacity-60 dark:opacity-40 transition-opacity duration-500 group-hover:opacity-80"
          />

          {/* Photo frame */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface shadow-xl shadow-black/10 dark:shadow-black/50">
            {/* Corner accents */}
            <div className="pointer-events-none absolute top-3 left-3 h-8 w-8 rounded-tl-xl border-t-2 border-l-2 border-primary/50 z-10" />
            <div className="pointer-events-none absolute bottom-3 right-3 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-accent/50 z-10" />

            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="/images/profile.jpg"
                alt="Yuvarasan Sivalingam"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                priority
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>

          {/* Floating chip */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel absolute -bottom-5 -right-5 rounded-2xl px-5 py-4 shadow-xl shadow-black/10 dark:shadow-black/40"
          >
            <p className="mb-0.5 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
              Current Focus
            </p>
            <p className="text-sm font-semibold text-foreground">AI Engineering</p>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
