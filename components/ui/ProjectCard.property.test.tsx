import { describe, it, expect, afterEach } from "vitest";
import { render, screen, within, cleanup } from "@testing-library/react";
import fc from "fast-check";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/data";

/**
 * Property 1: Completitud del contenido de tarjetas de proyecto
 *
 * For any project with valid fields (title, description, technologies, image,
 * optional demoUrl and githubUrl), rendering its ProjectCard must produce
 * output containing:
 *   - The project title
 *   - One tag per technology in the technologies array
 *   - An image element with the project title as alt text
 *   - A "Demo" link iff demoUrl is present
 *   - A "GitHub" link iff githubUrl is present
 *
 * Validates: Requirement 4.2
 */

afterEach(() => {
  cleanup();
});

// --- Arbitraries ---

/** Alphanumeric string without consecutive spaces to avoid text normalization issues */
const safeString = fc
  .stringMatching(/^[A-Za-z][A-Za-z0-9]{1,20}$/);

/** Technology names: short alphanumeric tokens */
const techName = fc
  .stringMatching(/^[A-Za-z][A-Za-z0-9.]{0,12}$/)
  .filter((s) => s.length >= 2);

const techArray = fc
  .uniqueArray(techName, { minLength: 1, maxLength: 5 })
  .filter((arr) => arr.length > 0);

const urlArb = safeString.map((s) => `https://example.com/${encodeURIComponent(s)}`);

const optionalUrl = fc.oneof(
  fc.constant(undefined),
  urlArb,
);

const projectArb: fc.Arbitrary<Project> = fc.record({
  id: safeString,
  title: safeString,
  description: safeString,
  image: safeString.map((s) => `/images/${encodeURIComponent(s)}.jpg`),
  technologies: techArray,
  demoUrl: optionalUrl,
  githubUrl: optionalUrl,
});

// --- Property tests ---

describe("Property 1: ProjectCard content completeness", () => {
  it("always renders the project title", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const { unmount, container } = render(<ProjectCard project={project} />);
        const scope = within(container);
        expect(scope.getByText(project.title)).toBeInTheDocument();
        unmount();
      }),
      { numRuns: 100 },
    );
  });

  it("renders one tag for each technology", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const { unmount, container } = render(<ProjectCard project={project} />);
        const scope = within(container);
        for (const tech of project.technologies) {
          expect(scope.getByText(tech)).toBeInTheDocument();
        }
        unmount();
      }),
      { numRuns: 100 },
    );
  });

  it("always renders an image element", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const { unmount, container } = render(<ProjectCard project={project} />);
        const img = container.querySelector("img");
        expect(img).not.toBeNull();
        expect(img!.getAttribute("alt")).toBe(project.title);
        unmount();
      }),
      { numRuns: 100 },
    );
  });

  it("renders Demo link iff demoUrl is present", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const { unmount, container } = render(<ProjectCard project={project} />);
        const scope = within(container);
        const demoLink = scope.queryByText("Demo");

        if (project.demoUrl) {
          expect(demoLink).toBeInTheDocument();
          expect(demoLink!.closest("a")).toHaveAttribute("href", project.demoUrl);
        } else {
          expect(demoLink).not.toBeInTheDocument();
        }
        unmount();
      }),
      { numRuns: 100 },
    );
  });

  it("renders GitHub link iff githubUrl is present", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const { unmount, container } = render(<ProjectCard project={project} />);
        const scope = within(container);
        const githubLink = scope.queryByText("GitHub");

        if (project.githubUrl) {
          expect(githubLink).toBeInTheDocument();
          expect(githubLink!.closest("a")).toHaveAttribute("href", project.githubUrl);
        } else {
          expect(githubLink).not.toBeInTheDocument();
        }
        unmount();
      }),
      { numRuns: 100 },
    );
  });
});
