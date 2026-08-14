"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

export function Achievements() {
  const { achievements } = portfolioData;
  const isSingle = achievements.length === 1;

  return (
    <SectionWrapper id="achievements" className="bg-surface/20">
      <SectionHeader
        title="Achievements & Awards"
        eyebrow="Recognition"
        subtitle="Recognition in hackathons and open-source contributions."
      />

      <div className={isSingle ? "mx-auto max-w-2xl" : "grid gap-6 md:grid-cols-2"}>
        {achievements.map((achievement, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 22 } }}
            className="group relative flex gap-6 overflow-hidden rounded-2xl border border-border/50 bg-background/70 p-7 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 dark:hover:shadow-accent/10 backdrop-blur-sm"
          >
            {/* Background glow */}
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/12"
            />

            {/* Trophy icon */}
            <div className="mt-0.5 shrink-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_4px_16px_-2px_rgba(139,92,246,0.4)]">
                <Trophy className="h-5 w-5" />
              </div>
            </div>

            <div className="relative z-10">
              <span className="mb-2 block font-mono text-xs font-semibold tracking-wider text-accent">
                {achievement.date}
              </span>
              <h3 className="mb-2.5 font-display text-lg font-bold text-foreground">
                {achievement.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {achievement.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
