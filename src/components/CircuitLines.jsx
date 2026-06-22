import styles from "./CircuitLines.module.css";

export default function CircuitLines() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 100 100" preserveAspectRatio="none">
        <line x1="2" y1="20" x2="12" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" />
        <line x1="12" y1="20" x2="12" y2="60" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" />
        <circle cx="12" cy="60" r="1" fill="#A855F7" />
        <line x1="12" y1="60" x2="2" y2="60" stroke="#A855F7" strokeWidth="0.3" opacity="0.5" />

        <line x1="98" y1="75" x2="88" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" />
        <line x1="88" y1="75" x2="88" y2="35" stroke="rgba(255,255,255,0.08)" strokeWidth="0.3" />
        <circle cx="88" cy="35" r="1" fill="#A855F7" />
        <line x1="88" y1="35" x2="98" y2="35" stroke="#A855F7" strokeWidth="0.3" opacity="0.5" />

        <line x1="2" y1="85" x2="8" y2="85" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
        <line x1="8" y1="85" x2="8" y2="92" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
        <line x1="8" y1="92" x2="2" y2="92" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />

        <line x1="98" y1="15" x2="92" y2="15" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
        <line x1="92" y1="15" x2="92" y2="8" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
        <line x1="92" y1="8" x2="98" y2="8" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
      </svg>

      <div className={styles.lineLeft} />
      <div className={styles.lineRight} />
    </div>
  );
}
