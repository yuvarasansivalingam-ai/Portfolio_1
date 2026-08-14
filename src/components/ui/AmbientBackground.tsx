"use client";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none"
    >
      {/* Base layer */}
      <div className="absolute inset-0 bg-background" />

      {/* Noise film */}
      <div className="noise-overlay" />

      {/* Primary glow — top-left */}
      <div
        className="absolute -top-[20%] -left-[15%] h-[700px] w-[700px] rounded-full bg-primary/[0.06] blur-[160px] motion-safe:animate-drift motion-reduce:animate-none dark:bg-primary/[0.08]"
      />

      {/* Accent glow — right-center */}
      <div
        className="absolute top-[25%] -right-[20%] h-[600px] w-[600px] rounded-full bg-accent/[0.06] blur-[160px] motion-safe:animate-drift-alt motion-reduce:animate-none dark:bg-accent/[0.08]"
        style={{ animationDelay: "-10s" }}
      />

      {/* Cyan glow — bottom-center */}
      <div
        className="absolute -bottom-[10%] left-[20%] h-[500px] w-[500px] rounded-full bg-secondary-accent/[0.04] blur-[180px] motion-safe:animate-drift motion-reduce:animate-none dark:bg-secondary-accent/[0.06]"
        style={{ animationDelay: "-18s" }}
      />

      {/* Mid-page glow for long scrolls */}
      <div
        className="absolute top-[60%] left-[45%] h-[400px] w-[400px] rounded-full bg-primary/[0.03] blur-[140px] motion-safe:animate-float-slow motion-reduce:animate-none dark:bg-primary/[0.05]"
        style={{ animationDelay: "-6s" }}
      />
    </div>
  );
}
