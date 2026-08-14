"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <SectionWrapper id="experience">
      <SectionHeader
        title="Experience"
        eyebrow="Where I've worked"
        subtitle="Professional journey and technical roles."
      />

      <div className="relative ml-5 md:ml-10">
        {/* Timeline line */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "top" }}
          className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-primary via-primary/30 to-transparent"
        />

        <div className="space-y-12">
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative pl-8 md:pl-14"
            >
              {/* Timeline node */}
              <div className="absolute left-0 top-1.5 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_0_4px] shadow-background transition-all duration-300 group-hover:bg-primary group-hover:shadow-[0_0_16px_-2px] group-hover:shadow-primary/50">
                <Briefcase className="h-3 w-3 text-primary transition-colors duration-300 group-hover:text-white" />
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-transparent bg-transparent p-5 transition-all duration-300 group-hover:border-border/50 group-hover:bg-surface/40 md:-mt-2 md:p-8">
                {/* Timeline label */}
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-primary">
                    {exp.timeline}
                  </span>
                  <span className="h-px flex-1 bg-border/40 max-w-[120px]" />
                </div>

                <h3 className="mb-1 font-display text-xl font-bold text-foreground md:text-2xl">
                  {exp.role}
                </h3>

                <p className="mb-4 flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {exp.company}
                </p>

                <p className="max-w-3xl text-[0.95rem] leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
