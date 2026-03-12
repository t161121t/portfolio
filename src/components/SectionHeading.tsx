"use client";

import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <ScrollReveal className="mb-16 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="bg-gradient-to-r from-accent to-accent-purple bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted">{subtitle}</p>
      )}
      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-accent to-accent-purple" />
    </ScrollReveal>
  );
}
