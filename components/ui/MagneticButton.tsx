"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMagneticButton } from "@/hooks/useMagneticButton";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
}: MagneticButtonProps) {
  const { ref, x, y } = useMagneticButton();

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      style={{ x, y }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
