"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Mail, ArrowRight, User, MessageSquare, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const { contact } = portfolioData.personal;
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 1200);
  };

  const inputBase =
    "w-full rounded-xl border border-border/60 bg-surface/40 py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all duration-200 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:bg-background/80 dark:bg-surface/30";

  return (
    <SectionWrapper id="contact" className="bg-surface/20">
      <SectionHeader
        title="Get in Touch"
        eyebrow="Let's connect"
        subtitle="Open for internships, freelance opportunities, and professional collaborations."
      />

      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left: info column */}
        <div className="space-y-10">
          <div className="space-y-5">
            <h3 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Let&apos;s build something extraordinary together.
            </h3>
            <p className="text-[1.02rem] leading-relaxed text-muted-foreground">
              Whether you have a specific project in mind or just want to
              discuss the future of AI and software engineering, my inbox is
              always open.
            </p>
          </div>

          {/* Contact links */}
          <div className="space-y-4">
            {[
              {
                href: `mailto:${contact.email}`,
                icon: Mail,
                label: contact.email,
                sublabel: "Email me directly",
                external: false,
              },
              {
                href: contact.github,
                icon: FaGithub,
                label: "GitHub",
                sublabel: "View my code",
                external: true,
              },
              {
                href: contact.linkedin,
                icon: FaLinkedin,
                label: "LinkedIn",
                sublabel: "Connect professionally",
                external: true,
              },
            ].map(({ href, icon: Icon, label, sublabel, external }) => (
              <motion.a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-background/60 p-4 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-surface/60"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-surface transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{sublabel}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 transition-all group-hover:text-primary group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-background/70 p-7 shadow-xl shadow-black/5 dark:shadow-black/35 backdrop-blur-sm md:p-10">
          {/* Subtle corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-primary/8 blur-[80px] dark:bg-primary/12"
          />

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col items-center justify-center py-14 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 320, damping: 20 }}
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-4 ring-primary/10"
                >
                  <CheckCircle2 className="h-8 w-8" />
                </motion.div>
                <h4 className="mb-2 font-display text-xl font-bold text-foreground">
                  Message Sent!
                </h4>
                <p className="mb-7 max-w-xs text-sm text-muted-foreground">
                  Thanks for reaching out — I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="focus-ring text-sm font-medium text-primary hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="relative z-10 space-y-5"
              >
                <h4 className="font-display text-lg font-bold text-foreground">Send a message</h4>

                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-foreground/80">
                    Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      type="text"
                      id="name"
                      required
                      className={inputBase}
                      placeholder="Your name"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-foreground/80">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      type="email"
                      id="email"
                      required
                      className={inputBase}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-foreground/80">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground/60" />
                    <textarea
                      id="message"
                      required
                      rows={5}
                      className={`${inputBase} resize-none`}
                      placeholder="How can we collaborate?"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={status !== "idle"}
                  className="h-12 w-full rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-60 bg-primary hover:bg-primary/90 hover:shadow-[0_8px_32px_-4px_rgba(79,114,255,0.50)]"
                >
                  {status === "idle" && (
                    <span className="flex items-center justify-center gap-2">
                      Send Message <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                  {status === "submitting" && (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Sending...
                    </span>
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
