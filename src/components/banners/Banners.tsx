import styles from "./Banners.module.css";

type StripProps = {
  words: string[];
  mark: string;
  className: string;
};

function Strip({ words, mark, className }: StripProps) {
  // Repeated so that one half is always much wider than the screen.
  const items = [...words, ...words, ...words];

  return (
    <div className={`${styles.strip} ${className}`}>
      {/* The outer layer is pushed by scrolling, the inner one by time. */}
      <div className={styles.drift}>
        <div className={styles.track}>
          {/* Two identical halves let the loop repeat without a jump. */}
          {[0, 1].map((half) => (
            <span key={half} className={styles.half}>
              {items.map((word, i) => (
                <span key={i} className={styles.item}>
                  {word}
                  <i className={styles.mark}>{mark}</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const verbs = ["Pressed", "Piled", "Sauced", "Served"];
const cravings = [
  "Double cheese",
  "Extra pickles",
  "No regrets",
  "One more bite",
];

/** Two crossing strips below the hero that level out as the page scrolls. */
export function HeroBanners() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <Strip
        words={verbs}
        mark="✱"
        className={`${styles.band} ${styles.big}`}
      />
      <Strip
        words={cravings}
        mark="●"
        className={`${styles.band} ${styles.small} ${styles.reverse}`}
      />
    </div>
  );
}

/** A single strip, between the menu and the hours. */
export function Banner() {
  return (
    <div aria-hidden="true">
      <Strip words={cravings} mark="★" className={styles.ink} />
    </div>
  );
}
