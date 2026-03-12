"use client";

import Image from "next/image";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { StaggerContainer, StaggerItem } from "./ScrollReveal";
import { aboutData, siteConfig } from "@/lib/data";
import {
  LightBulbIcon,
  AcademicCapIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const highlightIcons = [LightBulbIcon, AcademicCapIcon, UsersIcon];

export default function About() {
  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About" subtitle="自己紹介" />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Profile card */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all hover:border-accent/30">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 transition-all group-hover:bg-accent/10" />
              <div className="relative">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-purple">
                  <Image
                    src="/profile-icon.png"
                    alt={`${siteConfig.name}のプロフィール写真`}
                    width={112}
                    height={112}
                    className="h-28 w-28 rounded-full object-cover"
                    priority
                  />
                </div>
                <h3 className="mt-6 text-center text-2xl font-bold">
                  {siteConfig.name}
                </h3>
                <p className="mt-1 text-center text-sm text-muted">
                  {siteConfig.nameEn}
                </p>
                <p className="mt-1 text-center text-sm text-accent">
                  {siteConfig.role}
                </p>
                <div className="mt-6 flex justify-center gap-4">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-border p-2.5 text-muted transition-all hover:border-accent/50 hover:text-foreground"
                    aria-label="GitHub"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Philosophy and highlights */}
          <div className="lg:col-span-3">
            <ScrollReveal direction="right">
              <p className="text-lg leading-relaxed text-muted">
                {aboutData.philosophy}
              </p>
            </ScrollReveal>

            <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-3" staggerDelay={0.15}>
              {aboutData.highlights.map((item, i) => {
                const Icon = highlightIcons[i];
                return (
                  <StaggerItem key={item.title}>
                    <div className="group rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/30 hover:bg-surface-hover">
                      <Icon className="mb-4 h-8 w-8 text-accent transition-transform group-hover:scale-110" />
                      <h4 className="text-base font-semibold">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
