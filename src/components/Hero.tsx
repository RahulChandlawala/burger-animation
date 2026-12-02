import BurgerStage from "./BurgerStage";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <h1 className={styles.title}>PILED</h1>

      <BurgerStage />

      <div className={styles.kicker}>
        <p>Griddle burgers · Piled high · Est. 2026</p>
        <p className={styles.hint}>
          <b>Drag</b> to spin · <b>Click</b> to squish
          <span className={styles.hoverHint}>
            {" "}
            · <b>Hover</b> the layers
          </span>
        </p>
      </div>

      <div className={styles.bottom}>
        <p className={styles.tagline}>
          Pressed on the griddle.
          <br />
          Piled to the sky.
        </p>
        <p className={styles.scroll}>Scroll</p>
        <div className={styles.badges}>
          <span className={styles.hours}>Tue — Sun · From 11:30</span>
          <span className={styles.open}>Come hungry!</span>
        </div>
      </div>
    </section>
  );
}
