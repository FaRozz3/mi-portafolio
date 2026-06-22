import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiTailwindcss,
  SiFigma,
  SiDocker,
  SiGit,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
} from "react-icons/si";
import styles from "./Skills.module.css";

const SKILLS = [
  { name: "React", level: 90, icon: SiReact },
  { name: "Next.js", level: 85, icon: SiNextdotjs },
  { name: "TypeScript", level: 88, icon: SiTypescript },
  { name: "JavaScript", level: 92, icon: SiJavascript },
  { name: "Node.js", level: 80, icon: SiNodedotjs },
  { name: "Tailwind", level: 85, icon: SiTailwindcss },
  { name: "PostgreSQL", level: 75, icon: SiPostgresql },
  { name: "MongoDB", level: 72, icon: SiMongodb },
  { name: "GraphQL", level: 68, icon: SiGraphql },
  { name: "Figma", level: 70, icon: SiFigma },
  { name: "Docker", level: 65, icon: SiDocker },
  { name: "Git", level: 88, icon: SiGit },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Skills() {
  const [tooltip, setTooltip] = useState(null);
  const refMap = useRef({});

  const getTransform = useCallback((el) => {
    if (!el) return "";
    const rect = el.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    const rotateY = (x - 0.5) * 20;
    const rotateX = (0.5 - y) * 15;
    return `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }, []);

  const handleMouseEnter = (name, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip(name);
    refMap.current[name] = e.currentTarget;
  };

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    el.style.transform = getTransform(el);
  };

  const handleMouseLeave = () => {
    setTooltip(null);
    Object.values(refMap.current).forEach((el) => {
      if (el) el.style.transform = "perspective(600px) rotateX(0) rotateY(0)";
    });
  };

  const [barView, setBarView] = useState({});

  const handleBarView = (name) => (entry) => {
    if (entry.isIntersecting) {
      setBarView((p) => ({ ...p, [name]: true }));
    }
  };

  return (
    <section id="habilidades" className={styles.section}>
      <div className="container">
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Habilidades
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SKILLS.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.name}
                className={styles.card}
                variants={item}
                onMouseEnter={(e) => handleMouseEnter(s.name, e)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className={styles.cardIcon}>
                  <Icon size={22} />
                </div>
                <span className={styles.cardName}>{s.name}</span>
                <div className={styles.barTrack}>
                  <motion.div
                    className={styles.barFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  />
                </div>
                <span className={styles.cardLevel}>{s.level}%</span>
              </motion.div>
            );
          })}
        </motion.div>

        {tooltip && <div className={styles.tooltip}>{tooltip}</div>}
      </div>
    </section>
  );
}
