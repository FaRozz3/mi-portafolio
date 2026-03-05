"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface UseScrollRevealOptions {
  threshold?: number;
}

export function useScrollReveal(options?: UseScrollRevealOptions) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: options?.threshold ?? 0.2,
  });

  return { ref, isInView };
}
