# Implementation Plan: Portfolio Website

## Overview

Implementación incremental de un portafolio profesional con Next.js 14+ (App Router), Tailwind CSS, Framer Motion y Lucide-react. El plan sigue un enfoque bottom-up: primero configuración y estructura base, luego componentes reutilizables, después secciones individuales, y finalmente integración y testing. Cada paso construye sobre el anterior sin código huérfano.

## Tasks

- [x] 1. Set up project structure, configuration, and base styles
  - [x] 1.1 Initialize Next.js project with App Router and install dependencies (tailwindcss, framer-motion, lucide-react, fast-check, @testing-library/react, vitest)
    - Create `next.config.js` with image optimization settings
    - _Requirements: 11.1, 11.3_

  - [x] 1.2 Configure Tailwind CSS with custom purple color palette and glassmorphism utilities
    - Create `tailwind.config.ts` with extended colors (background #0a0a0a/#121212, purple #7c3aed/#a855f7/#6d28d9), backdrop-blur, and font family (Inter)
    - Create `app/globals.css` with base dark mode styles, CSS variables, and glassmorphism utility classes
    - _Requirements: 1.4, 9.3, 9.4, 11.2_

  - [x] 1.3 Create root layout (`app/layout.tsx`) as Server Component with metadata, font loading (Inter), and global wrapper
    - Import globals.css, set dark background, configure metadata for SEO
    - _Requirements: 1.1, 11.1_

- [x] 2. Implement data models, validators, and custom hooks
  - [x] 2.1 Create TypeScript interfaces and static data (`lib/data.ts`)
    - Define `PersonalInfo`, `SocialLink`, `Project`, `Skill`, `NavItem`, `ContactFormData`, `ContactFormErrors` interfaces
    - Populate with sample portfolio data (projects, skills, personal info, nav items)
    - _Requirements: 4.2, 5.1, 6.2_

  - [x] 2.2 Implement contact form validation (`lib/validators.ts`)
    - Implement `validateContactForm` and `isValidEmail` functions
    - Handle empty fields, whitespace-only fields, and invalid email format
    - _Requirements: 6.4, 6.5_

  - [x] 2.3 Write property test for contact form validation (Property 3)
    - **Property 3: Validación del formulario de contacto**
    - Generate random `ContactFormData` combinations (empty, whitespace, valid/invalid emails) with fast-check
    - Verify errors correspond exactly to invalid fields; valid data returns empty errors object
    - **Validates: Requirements 6.4, 6.5**

  - [x] 2.4 Implement custom hooks (`hooks/useScrollReveal.ts`, `hooks/useMagneticButton.ts`, `hooks/useCustomCursor.ts`)
    - `useScrollReveal`: Uses Framer Motion `useInView` to detect viewport entry
    - `useMagneticButton`: Calculates cursor distance to button center, applies proportional transform
    - `useCustomCursor`: Tracks mouse position, detects hover state, hides on touch devices
    - _Requirements: 8.2, 8.3, 8.4_

  - [x] 2.5 Write property test for magnetic button displacement (Property 4)
    - **Property 4: Desplazamiento del botón magnético**
    - Generate random cursor positions and button dimensions with fast-check
    - Verify displacement is proportional within influence radius and zero outside
    - **Validates: Requirement 8.3**

- [x] 3. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Build reusable UI components
  - [x] 4.1 Create `GlassCard` component (`components/ui/GlassCard.tsx`)
    - Client Component with `backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl` styling
    - Accept `children` and optional `className` props
    - _Requirements: 9.1, 9.2_

  - [x] 4.2 Create `ScrollReveal` wrapper component (`components/ui/ScrollReveal.tsx`)
    - Client Component using Framer Motion `useInView` and `motion.div`
    - Support `delay` and `direction` props for fade-in/slide-up animations
    - Respect `prefers-reduced-motion` media query
    - _Requirements: 8.4, 8.1_

  - [x] 4.3 Create `CustomCursor` component (`components/ui/CustomCursor.tsx`)
    - Client Component rendering a circle that follows the mouse with `mix-blend-mode: difference`
    - Use `useCustomCursor` hook, hide on touch devices via `pointer: coarse` media query
    - Use `requestAnimationFrame` for smooth position updates
    - _Requirements: 8.2_

  - [x] 4.4 Create `MagneticButton` component (`components/ui/MagneticButton.tsx`)
    - Client Component using `useMagneticButton` hook with `motion.button`
    - Accept `children`, `className`, and `onClick` props
    - _Requirements: 8.3_

  - [x] 4.5 Create `ProjectCard` component (`components/ui/ProjectCard.tsx`)
    - Client Component with GlassCard styling, Next.js `Image`, technology tags, demo/GitHub links
    - Hover effect: scale + glow border animation with Framer Motion
    - _Requirements: 4.2, 4.3, 4.4, 11.4_

  - [x] 4.6 Write property test for ProjectCard content completeness (Property 1)
    - **Property 1: Completitud del contenido de tarjetas de proyecto**
    - Generate random projects with valid fields using fast-check
    - Render `ProjectCard` and verify title, technology tags, image, and conditional demo/GitHub links are present
    - **Validates: Requirement 4.2**

  - [x] 4.7 Create `SkillBadge` component (`components/ui/SkillBadge.tsx`)
    - Client Component with Lucide-react icon and animated circular progress bar
    - Animate progress on viewport entry using Framer Motion
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 4.8 Write property test for skill level representation (Property 2)
    - **Property 2: Representación del nivel de habilidad**
    - Generate skills with random levels (0-100) using fast-check
    - Render `SkillBadge` and verify progress value corresponds proportionally to the level
    - **Validates: Requirement 5.2**

  - [x] 4.9 Create `Navbar` component (`components/ui/Navbar.tsx`)
    - Client Component with fixed position, smooth scroll navigation links
    - Mobile hamburger menu toggle for viewports < 768px
    - Track active section with scroll spy behavior
    - _Requirements: 1.2, 1.3, 10.2_

- [x] 5. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Build page sections
  - [x] 6.1 Create `HeroSection` component (`components/sections/HeroSection.tsx`)
    - Client Component with animated gradient name, professional tagline, and MagneticButton CTA with glow effect
    - Framer Motion fade-in + slide-up sequential entry animations using variants
    - CTA scrolls to contact section
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [x] 6.2 Create `AboutSection` component (`components/sections/AboutSection.tsx`)
    - Client Component with asymmetric CSS Grid layout (2 cols desktop, 1 col mobile)
    - Professional description text with ScrollReveal animations on each grid element
    - _Requirements: 3.1, 3.2, 3.3_

  - [x] 6.3 Create `ProjectsSection` component (`components/sections/ProjectsSection.tsx`)
    - Client Component rendering ProjectCard list in bento grid layout
    - Staggered ScrollReveal animations for sequential card appearance
    - Responsive: single column on mobile, bento grid on desktop
    - _Requirements: 4.1, 4.5, 10.3_

  - [x] 6.4 Create `SkillsSection` component (`components/sections/SkillsSection.tsx`)
    - Client Component with responsive grid of SkillBadge components
    - ScrollReveal animation on section entry
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 6.5 Create `ContactSection` component (`components/sections/ContactSection.tsx`)
    - Client Component with GlassCard containing form (name, email, message fields)
    - Real-time validation using `validateContactForm` on submit
    - Inline error messages below each invalid field
    - Social links with Lucide-react icons
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [x] 6.6 Create `Footer` component (`components/sections/Footer.tsx`)
    - Server Component with social links (Lucide-react icons) and authorship credits
    - Clean, minimal design consistent with dark theme
    - _Requirements: 7.1, 7.2_

- [x] 7. Assemble page and integrate all components
  - [x] 7.1 Create main page (`app/page.tsx`) composing all sections
    - Import and render Hero, About, Projects, Skills, Contact, and Footer sections in order
    - Add section `id` attributes for navigation anchors (#hero, #about, #projects, #skills, #contact)
    - _Requirements: 1.1, 1.2_

  - [x] 7.2 Wire Navbar and CustomCursor into root layout (`app/layout.tsx`)
    - Add Navbar and CustomCursor as global components in the layout
    - Ensure smooth scroll behavior is enabled on the html element
    - _Requirements: 1.2, 1.3, 8.2_

  - [x] 7.3 Ensure responsive design across all breakpoints
    - Verify Mobile First approach: base styles for mobile, `md:` and `lg:` breakpoints for tablet/desktop
    - Navbar adapts to hamburger menu below 768px
    - Bento grid collapses to single column below 768px
    - Test readability and usability from 320px to 1920px viewports
    - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [x] 8. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties using fast-check
- All Client Components use `"use client"` directive; layout and footer remain Server Components
- Framer Motion animations should respect `prefers-reduced-motion` for accessibility
