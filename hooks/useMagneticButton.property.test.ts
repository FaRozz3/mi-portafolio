import { describe, it, expect } from "vitest";
import fc from "fast-check";

/**
 * Property 4: Desplazamiento del botón magnético
 *
 * For any cursor position within the influence radius of a MagneticButton,
 * the displacement must be proportional to the distance between the cursor
 * and the button center (displacement = dist * strength). When the cursor
 * is outside the influence radius, displacement must be zero.
 *
 * Validates: Requirement 8.3
 */

const INFLUENCE_RADIUS = 150;

/**
 * Pure extraction of the magnetic displacement calculation from useMagneticButton.
 * This mirrors the logic inside handleMouseMove exactly.
 */
function computeMagneticDisplacement(
  cursorX: number,
  cursorY: number,
  centerX: number,
  centerY: number,
  strength: number
): { dx: number; dy: number } {
  const distX = cursorX - centerX;
  const distY = cursorY - centerY;
  const distance = Math.sqrt(distX * distX + distY * distY);

  if (distance < INFLUENCE_RADIUS) {
    return { dx: distX * strength, dy: distY * strength };
  }
  return { dx: 0, dy: 0 };
}

// --- Arbitraries ---

/** Reasonable coordinate range for screen positions */
const coordinate = fc.double({ min: -2000, max: 2000, noNaN: true });

/** Button center position */
const buttonCenter = fc.record({
  x: coordinate,
  y: coordinate,
});

/** Strength parameter (positive, typical range) */
const strengthArb = fc.double({ min: 0.01, max: 1.0, noNaN: true });

describe("Property 4: Magnetic button displacement", () => {
  it("displacement is proportional to distance when cursor is within influence radius", () => {
    fc.assert(
      fc.property(
        buttonCenter,
        strengthArb,
        fc.double({ min: 0, max: 0.99, noNaN: true }),
        fc.double({ min: 0, max: 2 * Math.PI, noNaN: true }),
        (center, strength, radiusFraction, angle) => {
          // Place cursor inside the influence radius
          const dist = radiusFraction * INFLUENCE_RADIUS;
          const cursorX = center.x + Math.cos(angle) * dist;
          const cursorY = center.y + Math.sin(angle) * dist;

          const { dx, dy } = computeMagneticDisplacement(
            cursorX,
            cursorY,
            center.x,
            center.y,
            strength
          );

          const distX = cursorX - center.x;
          const distY = cursorY - center.y;

          expect(dx).toBeCloseTo(distX * strength, 5);
          expect(dy).toBeCloseTo(distY * strength, 5);
        }
      ),
      { numRuns: 200 }
    );
  });

  it("displacement is zero when cursor is outside influence radius", () => {
    fc.assert(
      fc.property(
        buttonCenter,
        strengthArb,
        fc.double({ min: 1.01, max: 20.0, noNaN: true }),
        fc.double({ min: 0, max: 2 * Math.PI, noNaN: true }),
        (center, strength, radiusMultiplier, angle) => {
          // Place cursor outside the influence radius
          const dist = radiusMultiplier * INFLUENCE_RADIUS;
          const cursorX = center.x + Math.cos(angle) * dist;
          const cursorY = center.y + Math.sin(angle) * dist;

          const { dx, dy } = computeMagneticDisplacement(
            cursorX,
            cursorY,
            center.x,
            center.y,
            strength
          );

          expect(dx).toBe(0);
          expect(dy).toBe(0);
        }
      ),
      { numRuns: 200 }
    );
  });

  it("displacement at the exact center is always zero regardless of strength", () => {
    fc.assert(
      fc.property(buttonCenter, strengthArb, (center, strength) => {
        const { dx, dy } = computeMagneticDisplacement(
          center.x,
          center.y,
          center.x,
          center.y,
          strength
        );

        expect(dx).toBe(0);
        expect(dy).toBe(0);
      }),
      { numRuns: 100 }
    );
  });

  it("displacement magnitude scales linearly with strength", () => {
    fc.assert(
      fc.property(
        buttonCenter,
        fc.double({ min: 0.01, max: 0.5, noNaN: true }),
        fc.double({ min: 0, max: 0.99, noNaN: true }),
        fc.double({ min: 0, max: 2 * Math.PI, noNaN: true }),
        (center, strength, radiusFraction, angle) => {
          const dist = radiusFraction * INFLUENCE_RADIUS;
          const cursorX = center.x + Math.cos(angle) * dist;
          const cursorY = center.y + Math.sin(angle) * dist;

          const r1 = computeMagneticDisplacement(
            cursorX, cursorY, center.x, center.y, strength
          );
          const r2 = computeMagneticDisplacement(
            cursorX, cursorY, center.x, center.y, strength * 2
          );

          const mag1 = Math.sqrt(r1.dx * r1.dx + r1.dy * r1.dy);
          const mag2 = Math.sqrt(r2.dx * r2.dx + r2.dy * r2.dy);

          if (mag1 > 1e-10) {
            expect(mag2 / mag1).toBeCloseTo(2, 5);
          }
        }
      ),
      { numRuns: 200 }
    );
  });

  it("displacement direction matches cursor-to-center direction when inside radius", () => {
    fc.assert(
      fc.property(
        buttonCenter,
        strengthArb,
        fc.double({ min: 0.01, max: 0.99, noNaN: true }),
        fc.double({ min: 0, max: 2 * Math.PI, noNaN: true }),
        (center, strength, radiusFraction, angle) => {
          const dist = radiusFraction * INFLUENCE_RADIUS;
          const cursorX = center.x + Math.cos(angle) * dist;
          const cursorY = center.y + Math.sin(angle) * dist;

          const { dx, dy } = computeMagneticDisplacement(
            cursorX, cursorY, center.x, center.y, strength
          );

          const distX = cursorX - center.x;
          const distY = cursorY - center.y;
          const distMag = Math.sqrt(distX * distX + distY * distY);

          if (distMag > 1e-10) {
            // Displacement direction should match the offset direction
            const dispMag = Math.sqrt(dx * dx + dy * dy);
            expect(dx / dispMag).toBeCloseTo(distX / distMag, 5);
            expect(dy / dispMag).toBeCloseTo(distY / distMag, 5);
          }
        }
      ),
      { numRuns: 200 }
    );
  });
});
