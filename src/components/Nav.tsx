import Link from "next/link";
import styles from "./Nav.module.css";

const links = [
  { href: "#anatomy", label: "Anatomy" },
  { href: "#menu", label: "Menu" },
  { href: "#hours", label: "Hours" },
];

export default function Nav() {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.logo} aria-label="PILED home">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="50" fill="var(--yellow)" />
          <path
            id="ring"
            d="M50 14a36 36 0 1 1 0 72a36 36 0 1 1 0-72"
            fill="none"
          />
          <text className={styles.ringText}>
            <textPath href="#ring" textLength="224">
              PILED · BURGER · BAR ·
            </textPath>
          </text>
          <circle cx="50" cy="50" r="19" fill="var(--red)" />
          <text x="50" y="58" textAnchor="middle" className={styles.initial}>
            P
          </text>
        </svg>
      </a>

      <nav className={styles.links}>
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <Link href="/build" className={styles.order}>
        Build yours
      </Link>
    </header>
  );
}
