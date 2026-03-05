"use client";

import { useCustomCursor } from "@/hooks/useCustomCursor";

export default function CustomCursor() {
  const { position, isHovering, cursorRef } = useCustomCursor();

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden rounded-full mix-blend-difference md:pointer-coarse:hidden md:block"
      style={{
        width: isHovering ? 48 : 20,
        height: isHovering ? 48 : 20,
        backgroundColor: "white",
        transform: `translate(${position.x - (isHovering ? 24 : 10)}px, ${position.y - (isHovering ? 24 : 10)}px)`,
        transition: "width 0.2s ease, height 0.2s ease",
      }}
    />
  );
}
