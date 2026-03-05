# Documento de Diseño: Portfolio Website

## Visión General

Este documento describe el diseño técnico de un sitio web de portafolio profesional con estética dark mode y acentos púrpura. El sitio se construirá con Next.js 14+ (App Router), React.js, Tailwind CSS, Framer Motion y Lucide-react. El diseño sigue un enfoque Mobile First con animaciones premium (cursor personalizado, botones magnéticos, scroll reveal) y efectos visuales de glassmorphism y bento grid.

El objetivo es crear una experiencia visual de alta calidad tipo Awwwards, desplegable en Vercel o Netlify sin configuración adicional.

### Decisiones de Diseño Clave

- **Next.js App Router**: Se usa el directorio `app/` con Server Components por defecto y Client Components donde se necesiten interacciones (animaciones, formulario, cursor).
- **Tailwind CSS v3+**: Configuración extendida con colores púrpura personalizados y utilidades para glassmorphism.
- **Framer Motion**: Biblioteca principal para todas las animaciones (scroll reveal, hover, entrada de página).
- **Single Page Layout**: Todas las secciones en una sola página con navegación por anclas y smooth scroll.
- **Componentes Client vs Server**: Solo los componentes interactivos (animaciones, formulario, cursor) usan `"use client"`. El layout y metadata permanecen como Server Components.

## Arquitectura

### Diagrama de Arquitectura

```mermaid
graph TD
    subgraph "Next.js App Router"
        A[layout.tsx - Server Component] --> B[page.tsx - Server Component]
        B --> C[Hero Section - Client]
        B --> D[About Section - Client]
        B --> E[Projects Section - Client]
        B --> F[Skills Section - Client]
        B --> G[Contact Section - Client]
        B --> H[Footer - Server]
    end

    subgraph "Componentes Globales"
        I[Navbar - Client]
        J[CustomCursor - Client]
    end

    subgraph "Utilidades y Hooks"
        K[useScrollReveal Hook]
        L[useMagneticButton Hook]
        M[useCustomCursor Hook]
    end

    subgraph "Configuración"
        N[tailwind.config.ts]
        O[globals.css]
    end

    A --> I
    A --> J
    C --> K
    D --> K
    E --> K
    F --> K
    G --> L
    I --> L
    J --> M
```

### Estructura de Carpetas

```
app/
├── layout.tsx              # Layout raíz (Server Component) - metadata, fuentes, cursor global
├── page.tsx                # Página principal - compone todas las secciones
├── globals.css             # Estilos globales, variables CSS, glassmorphism utilities
├── favicon.ico
components/
├── sections/
│   ├── HeroSection.tsx     # Sección hero con gradiente animado y CTA
│   ├── AboutSection.tsx    # Sección sobre mí con grid asimétrica
│   ├── ProjectsSection.tsx # Galería bento grid con tarjetas glassmorphism
│   ├── SkillsSection.tsx   # Habilidades con barras de progreso animadas
│   ├── ContactSection.tsx  # Formulario de contacto con glassmorphism
│   └── Footer.tsx          # Footer con enlaces sociales
├── ui/
│   ├── Navbar.tsx          # Navegación fija con smooth scroll
│   ├── CustomCursor.tsx    # Cursor personalizado con mix-blend-mode
│   ├── MagneticButton.tsx  # Botón con efecto magnético
│   ├── ScrollReveal.tsx    # Wrapper de animación scroll reveal
│   ├── ProjectCard.tsx     # Tarjeta individual de proyecto
│   ├── SkillBadge.tsx      # Badge de habilidad con progreso
│   └── GlassCard.tsx       # Tarjeta reutilizable con glassmorphism
hooks/
├── useScrollReveal.ts      # Hook para detectar entrada en viewport
├── useMagneticButton.ts    # Hook para efecto magnético en botones
└── useCustomCursor.ts      # Hook para posición y estado del cursor
lib/
├── data.ts                 # Datos estáticos (proyectos, habilidades, info personal)
└── validators.ts           # Validación del formulario de contacto
tailwind.config.ts          # Configuración extendida con colores púrpura
next.config.js              # Configuración de Next.js
```

## Componentes e Interfaces

### Componentes de Sección

#### HeroSection
- **Tipo**: Client Component (`"use client"`)
- **Responsabilidad**: Renderizar la sección de bienvenida con nombre animado, mensaje profesional y CTA
- **Props**: Ninguna (datos importados de `lib/data.ts`)
- **Animaciones**: Fade-in + slide-up secuencial con Framer Motion `motion.div` y `variants`
- **CTA**: Componente `MagneticButton` con efecto glow que hace scroll a la sección de contacto

#### AboutSection
- **Tipo**: Client Component
- **Responsabilidad**: Mostrar perfil profesional en grid asimétrica
- **Props**: Ninguna
- **Layout**: CSS Grid con `grid-template-columns` asimétrico (2 columnas en desktop, 1 en móvil)
- **Animaciones**: `ScrollReveal` wrapper en cada elemento del grid

#### ProjectsSection
- **Tipo**: Client Component
- **Responsabilidad**: Renderizar galería de proyectos en bento grid
- **Props**: Ninguna
- **Layout**: Bento grid con `grid-template-columns` y `grid-row` variados
- **Hijos**: Lista de `ProjectCard` con animación secuencial (stagger)

#### SkillsSection
- **Tipo**: Client Component
- **Responsabilidad**: Mostrar habilidades técnicas con indicadores visuales
- **Props**: Ninguna
- **Layout**: Grid responsivo de badges/tarjetas de habilidad
- **Animaciones**: Barras de progreso circulares animadas al entrar en viewport

#### ContactSection
- **Tipo**: Client Component
- **Responsabilidad**: Formulario de contacto con validación client-side
- **Props**: Ninguna
- **Validación**: Validación en tiempo real de campos requeridos y formato de email
- **Layout**: Tarjeta `GlassCard` con formulario y enlaces sociales

#### Footer
- **Tipo**: Server Component
- **Responsabilidad**: Renderizar footer con enlaces sociales y créditos
- **Props**: Ninguna

### Componentes UI

#### Navbar
- **Tipo**: Client Component
- **Responsabilidad**: Navegación fija con enlaces a secciones
- **Comportamiento**: `position: fixed`, smooth scroll via `scrollIntoView({ behavior: 'smooth' })`, menú hamburguesa en móvil (<768px)
- **Estado**: `isMenuOpen` para toggle del menú móvil, `activeSection` para highlight de sección actual

#### CustomCursor
- **Tipo**: Client Component
- **Responsabilidad**: Renderizar cursor circular personalizado que sigue el ratón
- **Comportamiento**: Usa `mousemove` event listener, `mix-blend-mode: difference`, oculto en dispositivos táctiles
- **Estado**: Posición `{ x, y }` y estado `isHovering` para cambio de tamaño sobre elementos interactivos

#### MagneticButton
- **Tipo**: Client Component
- **Props**: `children: ReactNode`, `className?: string`, `onClick?: () => void`
- **Comportamiento**: Calcula distancia del cursor al centro del botón y aplica transformación proporcional con `motion.button`

#### ScrollReveal
- **Tipo**: Client Component
- **Props**: `children: ReactNode`, `delay?: number`, `direction?: 'up' | 'left' | 'right'`
- **Comportamiento**: Usa `useInView` de Framer Motion para detectar entrada en viewport y aplicar animación

#### ProjectCard
- **Tipo**: Client Component
- **Props**: `project: Project`
- **Comportamiento**: Tarjeta glassmorphism con imagen, tags de tecnología, enlaces demo/GitHub. Hover: scale + glow border

#### GlassCard
- **Tipo**: Client Component
- **Props**: `children: ReactNode`, `className?: string`
- **Estilo**: `backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl`

### Hooks Personalizados

#### useScrollReveal
```typescript
function useScrollReveal(options?: { threshold?: number }): {
  ref: RefObject<HTMLElement>;
  isInView: boolean;
}
```

#### useMagneticButton
```typescript
function useMagneticButton(strength?: number): {
  ref: RefObject<HTMLElement>;
  x: MotionValue<number>;
  y: MotionValue<number>;
}
```

#### useCustomCursor
```typescript
function useCustomCursor(): {
  position: { x: number; y: number };
  isHovering: boolean;
  cursorRef: RefObject<HTMLDivElement>;
}
```

## Modelos de Datos

### Interfaces TypeScript

```typescript
// lib/data.ts

interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  email: string;
  socialLinks: SocialLink[];
}

interface SocialLink {
  name: string;
  url: string;
  icon: string; // nombre del icono de Lucide-react
}

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;        // ruta a imagen optimizada con next/image
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  gridSpan?: {          // para layout bento grid
    cols: number;       // 1 o 2
    rows: number;       // 1 o 2
  };
}

interface Skill {
  name: string;
  icon: string;         // nombre del icono de Lucide-react
  level: number;        // 0-100 para barra de progreso
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

interface NavItem {
  label: string;
  href: string;         // #hero, #about, #projects, #skills, #contact
}

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
```

### Configuración de Tailwind CSS

```typescript
// tailwind.config.ts - colores personalizados extendidos
const config = {
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0a0a0a',
          secondary: '#121212',
        },
        purple: {
          DEFAULT: '#7c3aed',
          light: '#a855f7',
          dark: '#6d28d9',
          glow: 'rgba(124, 58, 237, 0.4)',
        },
      },
      backdropBlur: {
        glass: '16px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
```

### Validación del Formulario de Contacto

```typescript
// lib/validators.ts

function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  
  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'El nombre es requerido';
  }
  
  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'El correo electrónico es requerido';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Formato de correo electrónico inválido (ejemplo: usuario@dominio.com)';
  }
  
  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'El mensaje es requerido';
  }
  
  return errors;
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}
```

## Propiedades de Corrección

*Una propiedad es una característica o comportamiento que debe mantenerse verdadero en todas las ejecuciones válidas de un sistema — esencialmente, una declaración formal sobre lo que el sistema debe hacer. Las propiedades sirven como puente entre especificaciones legibles por humanos y garantías de corrección verificables por máquina.*

### Propiedad 1: Completitud del contenido de tarjetas de proyecto

*Para cualquier* proyecto con campos `title`, `description`, `technologies`, `image`, `demoUrl` y `githubUrl` definidos, al renderizar su `ProjectCard`, el resultado debe contener el título del proyecto, al menos una etiqueta de tecnología por cada elemento en `technologies`, un elemento de imagen, y enlaces a demo y GitHub cuando las URLs estén presentes.

**Valida: Requisito 4.2**

### Propiedad 2: Representación del nivel de habilidad

*Para cualquier* habilidad con un `level` entre 0 y 100, el indicador de progreso renderizado debe reflejar proporcionalmente ese valor — es decir, el valor visual del progreso debe corresponder al porcentaje definido en `level`.

**Valida: Requisito 5.2**

### Propiedad 3: Validación del formulario de contacto

*Para cualquier* `ContactFormData`, la función `validateContactForm` debe retornar un error para cada campo vacío o compuesto solo de espacios en blanco, y debe retornar un error de formato para cualquier cadena de email que no cumpla el patrón `[algo]@[algo].[algo]`. Si todos los campos son válidos (no vacíos y email con formato correcto), la función debe retornar un objeto de errores vacío.

**Valida: Requisitos 6.4, 6.5**

### Propiedad 4: Desplazamiento del botón magnético

*Para cualquier* posición del cursor dentro del radio de influencia de un `MagneticButton`, el desplazamiento aplicado al botón debe ser proporcional a la distancia entre el cursor y el centro del botón, y debe ser cero cuando el cursor está fuera del radio de influencia.

**Valida: Requisito 8.3**

## Manejo de Errores

### Formulario de Contacto
- **Campos vacíos**: Mostrar mensaje de validación inline debajo de cada campo vacío al intentar enviar. No bloquear la UI.
- **Email inválido**: Mostrar mensaje específico con ejemplo de formato correcto (`usuario@dominio.com`).
- **Envío fallido**: Si se integra un servicio de envío (fuera del alcance actual), mostrar toast/notificación de error con opción de reintentar.

### Imágenes
- **Imagen no encontrada**: Usar placeholder con fondo púrpura degradado y texto del título del proyecto.
- **Carga lenta**: El componente `Image` de Next.js maneja lazy loading y placeholder blur automáticamente.

### Navegación
- **Sección no encontrada**: Si un ancla no existe, el smooth scroll simplemente no se ejecuta. No se muestra error.

### Cursor Personalizado
- **Dispositivos táctiles**: Detectar `window.matchMedia('(pointer: coarse)')` y no renderizar el cursor personalizado.
- **Rendimiento**: Usar `requestAnimationFrame` para actualizar posición del cursor y evitar jank.

### Animaciones
- **Preferencia de movimiento reducido**: Respetar `prefers-reduced-motion` deshabilitando animaciones de Framer Motion cuando el usuario lo configure en su sistema operativo.

## Estrategia de Testing

### Enfoque Dual: Tests Unitarios + Tests Basados en Propiedades

Se utilizará un enfoque complementario de tests unitarios y tests basados en propiedades para lograr cobertura completa.

### Biblioteca de Property-Based Testing

- **Biblioteca**: `fast-check` (compatible con TypeScript y el ecosistema Jest/Vitest)
- **Framework de testing**: Vitest (integrado con Next.js)
- **Configuración**: Mínimo 100 iteraciones por test de propiedad

### Tests Basados en Propiedades

Cada propiedad de corrección se implementará como un único test basado en propiedades:

1. **Feature: portfolio-website, Property 1: Completitud del contenido de tarjetas de proyecto**
   - Generar proyectos aleatorios con campos válidos
   - Renderizar `ProjectCard` con cada proyecto generado
   - Verificar que el output contiene título, tags de tecnología, imagen y enlaces

2. **Feature: portfolio-website, Property 2: Representación del nivel de habilidad**
   - Generar habilidades con niveles aleatorios entre 0 y 100
   - Renderizar `SkillBadge` con cada habilidad
   - Verificar que el valor del progreso visual corresponde al nivel

3. **Feature: portfolio-website, Property 3: Validación del formulario de contacto**
   - Generar combinaciones aleatorias de `ContactFormData` (campos vacíos, whitespace, emails válidos/inválidos)
   - Ejecutar `validateContactForm` con cada combinación
   - Verificar que los errores corresponden exactamente a los campos inválidos

4. **Feature: portfolio-website, Property 4: Desplazamiento del botón magnético**
   - Generar posiciones aleatorias del cursor y dimensiones de botón
   - Calcular desplazamiento magnético
   - Verificar proporcionalidad dentro del radio y cero fuera del radio

### Tests Unitarios

Los tests unitarios cubrirán ejemplos específicos, edge cases y verificaciones estructurales:

- **Estructura de la página**: Verificar que todas las secciones (Hero, About, Projects, Skills, Contact, Footer) se renderizan
- **Navegación**: Verificar que los enlaces de navegación apuntan a las secciones correctas
- **Configuración de Tailwind**: Verificar que los colores púrpura personalizados están definidos
- **Footer**: Verificar que contiene enlaces sociales y créditos
- **Formulario de contacto**: Verificar que contiene los tres campos requeridos (nombre, email, mensaje)
- **Imágenes**: Verificar que se usa el componente `Image` de Next.js
- **Edge cases de validación**: Email con espacios, campos con solo whitespace, strings extremadamente largos
