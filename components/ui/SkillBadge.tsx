"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { Skill } from "@/lib/data";

interface SkillBadgeProps {
  skill: Skill;
}

const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function SkillBadge({ skill }: SkillBadgeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[skill.icon];
  const strokeDashoffset = CIRCUMFERENCE - (skill.level / 100) * CIRCUMFERENCE;

  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="absolute h-full w-full -rotate-90" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="4"
          />
          <motion.circle
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            stroke="url(#purpleGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={isInView ? { strokeDashoffset } : { strokeDashoffset: CIRCUMFERENCE }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
        {Icon && <Icon className="text-purple-light" size={28} />}
      </div>
      <span className="text-sm font-medium text-gray-300">{skill.name}</span>
      <span className="text-xs text-gray-500" aria-label={`${skill.level}% proficiency`}>
        {skill.level}%
      </span>
    </div>
  );
}
