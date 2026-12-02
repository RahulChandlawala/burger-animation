import styles from "./Footer.module.css";

// Placeholder details: swap in the real address and links.
const ADDRESS = "12 Sample Street, Your Town";
const ORDER_URL = "/build";
const DIRECTIONS_URL = "#order";

const ticker = "Pressed · Piled · Sauced · Served · ";

export default function Footer() {
  return (
    <footer id="order" className={styles.footer}>
      <div className={styles.content}>
        <p className={styles.kicker}>Come hungry · Leave happy</p>
        <h2>
          Let’s
          <br />
          eat!
        </h2>
        <address>
          <b>PILED Burger Bar</b>
          {ADDRESS}
        </address>
        <p>Tuesday to Sunday from 11:30. Walk right in.</p>
        <div className={styles.actions}>
          <a href={ORDER_URL} className={styles.primary}>
            Build your burger
          </a>
          <a href={DIRECTIONS_URL} className={styles.secondary}>
            Directions
          </a>
        </div>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        {/* Two identical halves let the loop repeat without a jump. */}
        <span>{ticker.repeat(4)}</span>
        <span>{ticker.repeat(4)}</span>
      </div>

      <div className={styles.legal}>
        <p>© 2026 PILED Burger Bar</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
