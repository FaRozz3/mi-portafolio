"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import { personalInfo } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
            About Me
          </h2>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Main description - spans wider */}
          <div className="md:col-span-7">
            <ScrollReveal delay={0.1}>
              <GlassCard className="h-full p-8">
                <h3 className="mb-4 text-xl font-semibold text-white">Who I Am</h3>
                <p className="text-lg leading-relaxed text-gray-300">
                  {personalInfo.description}
                </p>
              </GlassCard>
            </ScrollReveal>
          </div>

          {/* Stats column */}
          <div className="flex flex-col gap-6 md:col-span-5">
            <ScrollReveal delay={0.2} direction="right">
              <GlassCard className="flex items-center gap-4 p-6">
                <span className="text-4xl font-bold text-purple-light">5+</span>
                <span className="text-sm text-gray-400">Years of Experience</span>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3} direction="right">
              <GlassCard className="flex items-center gap-4 p-6">
                <span className="text-4xl font-bold text-purple-light">20+</span>
                <span className="text-sm text-gray-400">Projects Completed</span>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.4} direction="right">
              <GlassCard className="flex items-center gap-4 p-6">
                <span className="text-4xl font-bold text-purple-light">10+</span>
                <span className="text-sm text-gray-400">Happy Clients</span>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

