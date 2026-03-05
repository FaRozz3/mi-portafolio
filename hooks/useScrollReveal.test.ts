import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";

const mockUseInView = vi.fn(() => false);

vi.mock("framer-motion", () => ({
  useInView: (...args: any[]) => mockUseInView(...args),
}));

import { useScrollReveal } from "./useScrollReveal";

describe("useScrollReveal", () => {
  it("returns a ref and isInView boolean", () => {
    const { result } = renderHook(() => useScrollReveal());
    expect(result.current.ref).toBeDefined();
    expect(result.current.ref.current).toBeNull();
    expect(typeof result.current.isInView).toBe("boolean");
  });

  it("defaults threshold to 0.2 when no options provided", () => {
    mockUseInView.mockClear();
    renderHook(() => useScrollReveal());
    expect(mockUseInView).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ amount: 0.2, once: true })
    );
  });

  it("passes custom threshold as amount option", () => {
    mockUseInView.mockClear();
    renderHook(() => useScrollReveal({ threshold: 0.5 }));
    expect(mockUseInView).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ amount: 0.5, once: true })
    );
  });
});
