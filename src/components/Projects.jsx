import { useRef } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import styles from "./Projects.module.css";

const PROJECTS = [
  {
    title: "Synth Dashboard",
    desc: "Panel de analytics en tiempo real con gráficos interactivos y tema neon.",
    tags: ["React", "D3.js", "WebSocket"],
    demo: "#",
    code: "#",
    color: "#A855F7",
  },
  {
    title: "Void Commerce",
    desc: "Plataforma e-commerce headless con diseño oscuro y micro-interacciones.",
    tags: ["Next.js", "Stripe", "Tailwind"],
    demo: "#",
    code: "#",
    color: "#A855F7",
  },
  {
    title: "Neo CLI",
    desc: "Herramienta CLI para scaffolding de proyectos con templates personalizables.",
    tags: ["Node", "Commander", "Inquirer"],
    demo: "#",
    code: "#",
    color: "#A855F7",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function TiltCard({ children, className }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--rx", `${(y - 0.5) * -12}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: "perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        transition: "transform 0.15s ease-out",
      }}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className={styles.section}>
      <div className="container">
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Proyectos
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {PROJECTS.map((p, i) => (
            <motion.div key={i} variants={item}>
              <TiltCard className={styles.card}>
                <div className={styles.cardPreview}>
                  <div
                    className={styles.cardPlaceholder}
                    style={{ borderColor: p.color }}
                  >
                    <span className={styles.cardPlaceholderText}>
                      {p.title.charAt(0)}
                    </span>
                    <div className={styles.cardShine} />
                  </div>
                  <div className={styles.cardOverlay}>
                    <a
                      href={p.demo}
                      className={styles.overlayLink}
                      aria-label="Demo"
                    >
                      <FiExternalLink size={18} />
                      Demo
                    </a>
                    <a
                      href={p.code}
                      className={styles.overlayLink}
                      aria-label="Código"
                    >
                      <FiGithub size={18} />
                      Código
                    </a>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardDesc}>{p.desc}</p>
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
