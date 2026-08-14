"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion, type Variants } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  LineChart,
  MonitorSmartphone,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const pillVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 320, damping: 26 },
  },
};

type CategoryAccent = {
  icon: string;
  glow: string;
  pill: string;
  border: string;
};

const categoryStyles: Record<string, CategoryAccent> = {
  "Programming": {
    icon: "text-primary group-hover:bg-primary group-hover:text-white",
    glow: "group-hover:bg-primary/10",
    pill: "hover:border-primary/40 hover:text-primary",
    border: "group-hover:border-primary/25",
  },
  "Artificial Intelligence": {
    icon: "text-accent group-hover:bg-accent group-hover:text-white",
    glow: "group-hover:bg-accent/10",
    pill: "hover:border-accent/40 hover:text-accent",
    border: "group-hover:border-accent/25",
  },
  "Data Science": {
    icon: "text-secondary-accent group-hover:bg-secondary-accent group-hover:text-white",
    glow: "group-hover:bg-secondary-accent/10",
    pill: "hover:border-secondary-accent/40 hover:text-secondary-accent",
    border: "group-hover:border-secondary-accent/25",
  },
  "Frontend": {
    icon: "text-primary group-hover:bg-primary group-hover:text-white",
    glow: "group-hover:bg-primary/10",
    pill: "hover:border-primary/40 hover:text-primary",
    border: "group-hover:border-primary/25",
  },
  "Backend": {
    icon: "text-accent group-hover:bg-accent group-hover:text-white",
    glow: "group-hover:bg-accent/10",
    pill: "hover:border-accent/40 hover:text-accent",
    border: "group-hover:border-accent/25",
  },
  "Tools & Dev": {
    icon: "text-secondary-accent group-hover:bg-secondary-accent group-hover:text-white",
    glow: "group-hover:bg-secondary-accent/10",
    pill: "hover:border-secondary-accent/40 hover:text-secondary-accent",
    border: "group-hover:border-secondary-accent/25",
  },
};

const defaultStyle: CategoryAccent = {
  icon: "text-primary group-hover:bg-primary group-hover:text-white",
  glow: "group-hover:bg-primary/10",
  pill: "hover:border-primary/40 hover:text-primary",
  border: "group-hover:border-primary/25",
};

export function Skills() {
  const { skills } = portfolioData;

  const skillCategories: { title: string; items: string[]; icon: LucideIcon }[] = [
    { title: "Programming", items: skills.programming, icon: Code2 },
    { title: "Artificial Intelligence", items: skills.ai, icon: BrainCircuit },
    { title: "Data Science", items: skills.dataScience, icon: LineChart },
    { title: "Frontend", items: skills.frontend, icon: MonitorSmartphone },
    { title: "Backend", items: skills.backend, icon: Server },
    { title: "Tools & Dev", items: skills.tools, icon: Wrench },
  ];

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        title="Technical Expertise"
        eyebrow="What I work with"
        subtitle="A comprehensive toolkit spanning from foundational machine learning algorithms to modern web development frameworks."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
}}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map((category, idx) => {
          const Icon = category.icon;
          const styles = categoryStyles[category.title] ?? defaultStyle;

          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 24 } }}
              className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-surface/30 p-7 transition-all duration-300 hover:bg-surface/60 dark:hover:bg-surface/50 ${styles.border}`}
            >
              {/* Hover glow spot */}
              <div
                aria-hidden="true"
                className={`absolute -right-8 -top-8 h-36 w-36 rounded-full bg-transparent blur-2xl transition-colors duration-500 ${styles.glow}`}
              />

              {/* Header */}
              <h3 className="mb-5 flex items-center gap-3 text-base font-semibold text-foreground font-display">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-background transition-all duration-300 group-hover:border-transparent ${styles.icon}`}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                {category.title}
              </h3>

              {/* Skills pills */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
                className="flex flex-wrap gap-2"
              >
                {category.items.map((skill, skillIdx) => (
                  <motion.span
                    key={skillIdx}
                    variants={pillVariants}
                    whileHover={{ scale: 1.06, y: -1 }}
                    className={`cursor-default rounded-full border border-border/50 bg-background px-3.5 py-1.5 text-[0.78rem] font-medium text-muted-foreground transition-all ${styles.pill}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
