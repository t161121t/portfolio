"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { StaggerContainer, StaggerItem } from "./ScrollReveal";
import { skillsData } from "@/lib/data";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-border">
        <motion.div
          className="skill-bar h-full rounded-full bg-gradient-to-r from-accent to-accent-purple"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Skills" subtitle="技術スタック" />

        <StaggerContainer className="grid gap-8 md:grid-cols-3" staggerDelay={0.2}>
          {skillsData.map((category) => (
            <StaggerItem key={category.category}>
              <div className="rounded-2xl border border-border bg-surface p-8 transition-all hover:border-accent/30">
                <h3 className="mb-8 text-lg font-bold">
                  <span className="bg-gradient-to-r from-accent to-accent-purple bg-clip-text text-transparent">
                    {category.category}
                  </span>
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, j) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={j * 0.1}
                    />
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
