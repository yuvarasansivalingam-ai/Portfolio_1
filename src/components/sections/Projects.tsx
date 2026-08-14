"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, Layers, Puzzle, Rocket, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";

type Project = (typeof portfolioData.projects)[number];

const detailFields: {
  key: "architecture" | "challenges" | "futureImprovements";
  label: string;
  icon: typeof Layers;
}[] = [
  { key: "architecture", label: "Architecture", icon: Layers },
  { key: "challenges", label: "Challenges", icon: Puzzle },
  { key: "futureImprovements", label: "Future Improvements", icon: Rocket },
];

const projectColors = [
  { from: "from-primary/20", to: "to-accent/10", text: "text-primary", accent: "primary" },
  { from: "from-accent/20", to: "to-secondary-accent/10", text: "text-accent", accent: "accent" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const reverse = index % 2 !== 0;

  const intro = project.problem ?? project.description ?? "";
  const availableDetails = detailFields.filter((f) => Boolean(project[f.key]));
  const colors = projectColors[index % projectColors.length];

  return (
    <div
      className={`flex flex-col items-start gap-12 lg:gap-20 ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
{/* Visual Side */}
<div className="w-full lg:w-1/2">
  <motion.div
    whileHover={{ y: -8, scale: 1.01 }}
    transition={{ type: "spring", stiffness: 280, damping: 22 }}
    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/50 bg-surface/50 shadow-xl shadow-black/5 dark:shadow-black/35"
  >
    {/* Gradient overlay */}
    <div
      className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-br ${colors.from} ${colors.to} opacity-10 transition-opacity duration-500 group-hover:opacity-5`}
    />

    {/* Browser chrome mock */}
    <div className="relative flex h-full w-full flex-col">
      <div className="flex items-center gap-1.5 border-b border-border/40 bg-background/40 px-4 py-2.5 backdrop-blur-sm">
        <span className="h-2 w-2 rounded-full bg-red-400/60" />
        <span className="h-2 w-2 rounded-full bg-yellow-400/60" />
        <span className="h-2 w-2 rounded-full bg-green-400/60" />

        <div className="ml-3 flex-1 rounded-md border border-border/30 bg-background/40 px-3 py-0.5">
          <span className="font-mono text-[0.6rem] text-muted-foreground/50">
            {project.liveDemo || "localhost:3000"}
          </span>
        </div>
      </div>

      {/* Project image */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-background">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-[75%] w-[85%] object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="bg-dot-grid flex h-full w-full flex-col items-center justify-center p-8 text-center">
            <div
              className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background/60 ${colors.text} backdrop-blur-sm`}
            >
              <Code2 className="h-6 w-6" />
            </div>

            <span
              className={`font-display text-xl font-bold tracking-tight ${colors.text} opacity-40 md:text-2xl`}
            >
              {project.title}
            </span>

            <span className="mt-2 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground/50">
              Project Interface
            </span>
          </div>
        )}
      </div>

      {/* Tech stack hover overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/95 p-8 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Tech Stack
        </p>

        <div className="flex flex-wrap justify-center gap-2.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border/50 bg-surface px-4 py-1.5 text-sm font-medium text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
</div>
      {/* Content Side */}
      <div className="w-full space-y-7 lg:w-1/2">
        <div>
          <span className={`font-mono text-xs font-semibold tracking-widest uppercase ${colors.text}`}>
            {String(index + 1).padStart(2, "0")} / Project
          </span>
          <h3 className="mb-3 mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
            {project.title}
          </h3>
          <p className="text-[1.02rem] leading-relaxed text-muted-foreground">{intro}</p>
        </div>

        <div className="space-y-3">
          {project.solution && (
            <div className="rounded-xl border border-border/50 bg-background/60 p-5 backdrop-blur-sm">
              <h4 className="mb-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-widest text-primary">
                The Solution
              </h4>
              <p className="text-[0.92rem] leading-relaxed text-muted-foreground">{project.solution}</p>
            </div>
          )}
          <div className="rounded-xl border border-border/50 bg-background/60 p-5 backdrop-blur-sm">
            <h4 className="mb-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-widest text-accent">
              The Outcome
            </h4>
            <p className="text-[0.92rem] leading-relaxed text-muted-foreground">{project.outcome}</p>
          </div>

          {availableDetails.length > 0 && (
            <div className="rounded-xl border border-border/50 bg-background/60 backdrop-blur-sm overflow-hidden">
              <button
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="focus-ring flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-secondary-accent">
                  More Details
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 border-t border-border/40 px-5 py-4">
                      {availableDetails.map(({ key, label, icon: Icon }) => (
                        <div key={key}>
                          <h5 className="mb-1.5 flex items-center gap-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
                            <Icon className="h-3 w-3" />
                            {label}
                          </h5>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {project[key]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveDemo && (
            <Button
              render={<a href={project.liveDemo} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_8px_28px_-4px_rgba(79,114,255,0.45)]"
            >
              Live Demo <ExternalLink className="ml-2 h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            variant="outline"
            render={<a href={project.github} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            className="rounded-full border-border/60 bg-surface/60 px-6 py-2 text-sm font-semibold backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-surface hover:border-primary/40"
          >
            <FaGithub className="mr-2 h-4 w-4" /> GitHub
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <SectionWrapper id="projects" className="bg-surface/20">
      <SectionHeader
        title="Featured Work"
        eyebrow="Selected projects"
        subtitle="Selected projects demonstrating my ability to build complex, intelligent systems from architecture to deployment."
      />

      <div className="space-y-24 md:space-y-32">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} index={idx} />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
