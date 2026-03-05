"use client";

import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { personalInfo } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function HeroSection() {
  const prefersReduced = useReducedMotion();

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6"
    >
      <motion.div
        className="max-w-3xl text-center"
        variants={prefersReduced ? undefined : container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={prefersReduced ? undefined : item}
          className="mb-4 text-5xl font-bold leading-tight md:text-7xl"
        >
          <span className="bg-gradient-to-r from-purple to-purple-light bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </motion.h1>

        <motion.p
          variants={prefersReduced ? undefined : item}
          className="mb-8 text-lg text-gray-400 md:text-xl"
        >
          {personalInfo.title}
        </motion.p>

        <motion.div variants={prefersReduced ? undefined : item}>
          <MagneticButton
            onClick={scrollToContact}
            className="relative rounded-full bg-purple px-8 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-shadow hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]"
          >
            Get in Touch
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
