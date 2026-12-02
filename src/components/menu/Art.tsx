import type { Filling } from "./items";
import styles from "./Menu.module.css";

/** A flat drawing of a burger, or of the side order when there are no fillings. */
export default function Art({ fillings }: { fillings: Filling[] }) {
  if (fillings.length === 0) {
    return (
      <div className={styles.side} aria-hidden="true">
        <div className={styles.fries} />
        <div className={styles.shake} />
      </div>
    );
  }

  return (
    <div className={styles.burger} aria-hidden="true">
      <span className={styles.crown} />
      {fillings.map((filling, i) => (
        <span key={i} className={styles[filling]} />
      ))}
      <span className={styles.base} />
    </div>
  );
}
