import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";

const ROLES = [
  "Desarrollador Frontend",
  "Arquitecto UI",
  "Amante del código limpio",
  "Creador de experiencias",
];
const TYPING_SPEED = 70;
const PAUSE = 1800;

function FloatingShape({ className, children }) {
  return <div className={className}>{children}</div>;
}

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [phase, setPhase] = useState("typing");
  const [done, setDone] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const idxRef = useRef(0);
  const pauseRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      });
    };
    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const currentRole = ROLES[roleIdx];

    if (phase === "typing") {
      idxRef.current = 0;
      setDisplayed("");
      setDone(false);

      const interval = setInterval(() => {
        idxRef.current += 1;
        setDisplayed(currentRole.slice(0, idxRef.current));
        if (idxRef.current >= currentRole.length) {
          clearInterval(interval);
          setDone(true);
          pauseRef.current = setTimeout(() => setPhase("erasing"), PAUSE);
        }
      }, TYPING_SPEED);

      return () => {
        clearInterval(interval);
        clearTimeout(pauseRef.current);
      };
    }

    if (phase === "erasing") {
      idxRef.current = currentRole.length;
      setDone(false);

      const interval = setInterval(() => {
        idxRef.current -= 1;
        setDisplayed(currentRole.slice(0, idxRef.current));
        if (idxRef.current <= 0) {
          clearInterval(interval);
          setRoleIdx((p) => (p + 1) % ROLES.length);
          setPhase("typing");
        }
      }, TYPING_SPEED / 1.5);

      return () => clearInterval(interval);
    }
  }, [phase, roleIdx]);

  const tilt = {
    x: mousePos.x * -20,
    y: mousePos.y * 20,
  };

  return (
    <section
      id="hero"
      className={styles.section}
      ref={sectionRef}
    >
      <FloatingShape>
        <div
          className={styles.floatSquare}
          style={{
            transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
          }}
        />
      </FloatingShape>
      <FloatingShape>
        <div
          className={styles.floatDot}
          style={{
            transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px)`,
          }}
        />
      </FloatingShape>
      <FloatingShape>
        <div
          className={styles.floatRing}
          style={{
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * -20}px)`,
          }}
        />
      </FloatingShape>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className={styles.avatarWrapper}>
          <div className={styles.avatarGlow} />
          <div className={styles.avatarBorder} />
          <div className={styles.avatar}>
            <span className={styles.avatarText}>NP</span>
          </div>
        </div>

        <motion.h1
          className={styles.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Francisco
        </motion.h1>

        <motion.p
          className={styles.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          {displayed}
          <span
            className={`${styles.cursor} ${done ? styles.cursorBlink : ""}`}
          >
            _
          </span>
        </motion.p>

        <motion.p
          className={styles.sub}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          Construyo interfaces limpias, rápidas y con carácter.
        </motion.p>

        <motion.div
          className={styles.btnRow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.9 }}
        >
          <a href="#" className={styles.btn}>
            Descargar CV
          </a>
          <span className={styles.scrollHint}>
            Desliza para conocer más
            <span className={styles.scrollArrow}>&darr;</span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
