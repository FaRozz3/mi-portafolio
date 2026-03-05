import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCustomCursor } from "./useCustomCursor";

describe("useCustomCursor", () => {
  beforeEach(() => {
    // Default to non-touch device
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(pointer: coarse)" ? false : false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
  });

  it("returns initial position at (0, 0)", () => {
    const { result } = renderHook(() => useCustomCursor());
    expect(result.current.position).toEqual({ x: 0, y: 0 });
  });

  it("returns isHovering as false initially", () => {
    const { result } = renderHook(() => useCustomCursor());
    expect(result.current.isHovering).toBe(false);
  });

  it("returns a cursorRef", () => {
    const { result } = renderHook(() => useCustomCursor());
    expect(result.current.cursorRef).toBeDefined();
    expect(result.current.cursorRef.current).toBeNull();
  });

  it("hides cursor on touch devices", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === "(pointer: coarse)" ? true : false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });

    const { result } = renderHook(() => useCustomCursor());
    expect(result.current.isHovering).toBe(false);
  });

  it("updates position on mousemove for non-touch devices", async () => {
    const { result } = renderHook(() => useCustomCursor());

    // Mock requestAnimationFrame to execute immediately
    const originalRAF = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    };

    await act(async () => {
      window.dispatchEvent(
        new MouseEvent("mousemove", { clientX: 100, clientY: 200 })
      );
    });

    expect(result.current.position).toEqual({ x: 100, y: 200 });

    window.requestAnimationFrame = originalRAF;
  });
});
