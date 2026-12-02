import styles from "./Definition.module.css";

/** The brand name explained like a dictionary entry. */
export default function Definition() {
  return (
    <section className={styles.section} aria-labelledby="definition-title">
      <div className={styles.entry}>
        <h2 id="definition-title">Piled</h2>
        <p className={styles.meta}>
          [pyld] <em>adjective</em> · seriously tall
        </p>
        <p className={styles.meaning}>
          The state of a burger that no longer fits in one hand. Usually begins
          with “I’ll just have something small” and ends with extra cheese, a
          side of fries and a shake nobody planned on. Side effects include saucy
          elbows, long silences and ordering the same again.
        </p>
        <p className={styles.synonyms}>
          <b>Synonyms:</b> glorious mess, two-napkin job, no regrets
        </p>
      </div>

      <div className={styles.badge} aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <path
            id="badge-ring"
            d="M60 14a46 46 0 1 1 0 92a46 46 0 1 1 0-92"
            fill="none"
          />
          <text>
            <textPath href="#badge-ring" textLength="286">
              REAL BEEF · ZERO REGRET ·
            </textPath>
          </text>
        </svg>
        <span>★</span>
      </div>
    </section>
  );
}
