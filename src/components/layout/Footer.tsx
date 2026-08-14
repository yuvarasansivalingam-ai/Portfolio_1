"use client";

import { portfolioData } from "@/data/portfolio";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const socialLinks = [
  {
    icon: FaGithub,
    href: portfolioData.personal.contact.github,
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: portfolioData.personal.contact.linkedin,
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: `mailto:${portfolioData.personal.contact.email}`,
    label: "Email",
  },
];

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/40 bg-surface/20 py-16">
      {/* Top highlight */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-[min(500px,80%)] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid gap-10 sm:grid-cols-3 items-start">

          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight text-foreground focus-ring rounded-md inline-block">
              YS<span className="text-primary">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-[220px]">
              AI Engineering Student building intelligent, full-stack software.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="mb-4 font-mono text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground/60">
              Navigation
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-ring rounded"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="mb-4 font-mono text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground/60">
              Connect
            </p>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="group inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-ring rounded"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4 text-primary/60 transition-colors group-hover:text-primary" />
                  {label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/40 pt-7 sm:flex-row">
          <p className="text-xs text-muted-foreground/70">
            &copy; {year} {portfolioData.personal.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/50">
            Built with Next.js, TypeScript &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
