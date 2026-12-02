import type { CSSProperties } from "react";
import styles from "./Definition.module.css";

const word = "Piled";
// How far each letter leans before it swings into place.
const leans = [-13, -12, 14, 12, -13];

const meaning =
  "The state of a burger that no longer fits in one hand. Usually begins with “I’ll just have something small” and ends with extra cheese, a side of fries and a shake nobody planned on. Side effects include saucy elbows, long silences and ordering the same again.".split(
    " ",
  );

/** The brand name explained like a dictionary entry. */
export default function Definition() {
  return (
    <section className={styles.section} aria-labelledby="definition-title">
      <div className={styles.card}>
        <h2 id="definition-title" className={styles.word} aria-label={word}>
          {[...word].map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              style={{ "--lean": `${leans[i]}deg`, "--i": i } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </h2>
        <p className={styles.meta}>
          [pyld] <em>adjective</em> · seriously tall
        </p>
        <p className={styles.meaning}>
          {meaning.map((text, i) => (
            <span
              key={i}
              style={{ "--at": i / meaning.length } as CSSProperties}
            >
              {text}{" "}
            </span>
          ))}
        </p>
        <p className={styles.synonyms}>
          <b>Synonyms:</b> glorious mess, two-napkin job, no regrets
        </p>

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
      </div>
    </section>
  );
}
