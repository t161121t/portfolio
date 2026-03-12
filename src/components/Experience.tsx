"use client";

import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { experienceData } from "@/lib/data";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

const typeConfig = {
  work: { icon: BriefcaseIcon, color: "text-accent", bg: "bg-accent/10", border: "border-accent/30" },
  education: { icon: AcademicCapIcon, color: "text-accent-purple", bg: "bg-accent-purple/10", border: "border-accent-purple/30" },
  project: { icon: RocketLaunchIcon, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/30" },
};

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="Experience" subtitle="経歴" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {experienceData.map((exp, i) => {
              const config = typeConfig[exp.type];
              const Icon = config.icon;
              const isLeft = i % 2 === 0;

              return (
                <ScrollReveal
                  key={`${exp.period}-${exp.title}`}
                  direction={isLeft ? "left" : "right"}
                  delay={i * 0.1}
                >
                  <div className="relative flex gap-6 md:gap-0">
                    {/* Icon marker */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background md:absolute md:left-1/2 md:-translate-x-1/2">
                      <Icon className={`h-5 w-5 ${config.color}`} />
                    </div>

                    {/* Content card */}
                    <div
                      className={`flex-1 md:w-[calc(50%-40px)] ${
                        isLeft ? "md:mr-auto md:pr-16" : "md:ml-auto md:pl-16"
                      }`}
                    >
                      <div className={`rounded-xl border ${config.border} bg-surface p-6 transition-all hover:bg-surface-hover`}>
                        <span className={`text-xs font-medium ${config.color}`}>
                          {exp.period}
                        </span>
                        <h3 className="mt-2 text-lg font-bold">{exp.title}</h3>
                        <p className="mt-1 text-sm text-muted">{exp.organization}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
