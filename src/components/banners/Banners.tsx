import styles from "./Banners.module.css";

type StripProps = {
  words: string[];
  mark: string;
  className: string;
};

function Strip({ words, mark, className }: StripProps) {
  const half = words.map((word) => `${word} ${mark} `).join("").repeat(3);

  return (
    <div className={`${styles.strip} ${className}`}>
      <div className={styles.track}>
        {/* Two identical halves let the loop repeat without a jump. */}
        <span>{half}</span>
        <span>{half}</span>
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

/** Two strips crossing each other, between the hero and the anatomy. */
export function CrossedBanners() {
  return (
    <div className={styles.crossed} aria-hidden="true">
      <Strip words={verbs} mark="✱" className={styles.yellow} />
      <Strip words={cravings} mark="●" className={styles.cream} />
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
