"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  ExternalLink,
} from "lucide-react";

function CertificateModal({
  index,
  onClose,
  onNavigate,
}: {
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const { certificates } = portfolioData;
  const cert = certificates[index];
  const [zoomed, setZoomed] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const [prevIndex, setPrevIndex] = useState(index);
  if (index !== prevIndex) {
    setPrevIndex(index);
    setZoomed(false);
  }

  useEffect(() => {
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % certificates.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + certificates.length) % certificates.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, certificates.length, onClose, onNavigate]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-4 backdrop-blur-xl md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-elevated relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/50 dark:shadow-black/70"
      >
        {/* Modal header */}
        <div className="flex items-center justify-between border-b border-border/40 px-5 py-3.5 md:px-6">
          <div className="flex items-center gap-2.5 text-secondary-accent">
            <Award className="h-4 w-4" />
            <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
              {index + 1} / {certificates.length}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setZoomed((v) => !v)}
              className="focus-ring rounded-full p-2 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
            >
              {zoomed ? <ZoomOut className="h-[17px] w-[17px]" /> : <ZoomIn className="h-[17px] w-[17px]" />}
            </button>
            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring rounded-full p-2 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              aria-label="Open image in new tab"
            >
              <ExternalLink className="h-[17px] w-[17px]" />
            </a>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="focus-ring rounded-full p-2 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Image area */}
        <div
          ref={constraintsRef}
          className="bg-dot-grid relative flex h-[55vh] items-center justify-center overflow-hidden bg-surface/40 md:h-[65vh]"
        >
          <motion.div
            key={`${index}-${zoomed}`}
            drag={zoomed}
            dragConstraints={constraintsRef}
            dragElastic={0.04}
            animate={{ scale: zoomed ? 2.2 : 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`relative h-full w-full ${zoomed ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            <Image
              src={cert.image}
              alt={cert.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              quality={95}
              className="object-contain p-5 select-none"
              draggable={false}
              priority
            />
          </motion.div>

          {certificates.length > 1 && !zoomed && (
            <>
              <button
                onClick={() => onNavigate((index - 1 + certificates.length) % certificates.length)}
                className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border/50 bg-background/80 p-2 text-foreground backdrop-blur-sm transition-all hover:bg-background hover:border-primary/40"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => onNavigate((index + 1) % certificates.length)}
                className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border/50 bg-background/80 p-2 text-foreground backdrop-blur-sm transition-all hover:bg-background hover:border-primary/40"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border/40 px-5 py-4 md:px-6">
          <h3 className="font-display text-base font-bold text-foreground">{cert.title}</h3>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{cert.issuer}</p>
            <span className="font-mono text-sm text-primary">{cert.date}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Certificates() {
  const { certificates } = portfolioData;
  const [selected, setSelected] = useState<number | null>(null);

  const handleNavigate = useCallback((next: number) => setSelected(next), []);

  return (
    <SectionWrapper id="certificates">
      <SectionHeader
        title="Certifications"
        eyebrow="Continuous learning"
        subtitle="Continuous learning and professional validation in AI and Cloud technologies."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {certificates.map((cert, idx) => (
          <motion.button
            key={idx}
            variants={{
              hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 22 } }}
            onClick={() => setSelected(idx)}
            className="group focus-ring relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/50 bg-surface/30 p-5 text-left transition-all duration-300 hover:border-primary/30 hover:bg-surface/60"
          >
            {/* Hover glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-secondary-accent/0 to-primary/0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:from-secondary-accent/12 group-hover:to-primary/8 group-hover:opacity-100" />

            <div className="relative z-10">
              {/* Certificate thumbnail */}
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-border/40 bg-background/60">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="font-display text-sm font-bold leading-snug text-foreground">
                  {cert.title}
                </h3>
                <Award className="h-4 w-4 shrink-0 text-secondary-accent mt-0.5" />
              </div>
              <p className="text-xs font-medium text-muted-foreground">{cert.issuer}</p>
            </div>

            <div className="relative z-10 mt-4 flex items-center justify-between border-t border-border/40 pt-4">
              <span className="font-mono text-xs font-semibold text-primary">{cert.date}</span>
              <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                View →
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {selected !== null && (
          <CertificateModal
            index={selected}
            onClose={() => setSelected(null)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
