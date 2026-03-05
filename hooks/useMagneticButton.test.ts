import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";

// Mock framer-motion with realistic MotionValue-like objects
const mockMotionValue = (initial: number) => {
  let value = initial;
  return {
    get: () => value,
    set: (v: number) => {
      value = v;
    },
    on: vi.fn(),
    destroy: vi.fn(),
  };
};

vi.mock("framer-motion", () => ({
  useMotionValue: (initial: number) => mockMotionValue(initial),
  useSpring: (source: any) => source,
}));

import { useMagneticButton } from "./useMagneticButton";

describe("useMagneticButton", () => {
  it("returns a ref and motion values for x and y", () => {
    const { result } = renderHook(() => useMagneticButton());
    expect(result.current.ref).toBeDefined();
    expect(result.current.ref.current).toBeNull();
    expect(result.current.x).toBeDefined();
    expect(result.current.y).toBeDefined();
  });

  it("initializes x and y to 0", () => {
    const { result } = renderHook(() => useMagneticButton());
    expect(result.current.x.get()).toBe(0);
    expect(result.current.y.get()).toBe(0);
  });

  it("accepts a custom strength parameter", () => {
    const { result } = renderHook(() => useMagneticButton(0.5));
    expect(result.current.ref).toBeDefined();
  });
});
