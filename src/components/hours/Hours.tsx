"use client";

import { useSyncExternalStore } from "react";
import styles from "./Hours.module.css";

/** Days are numbered as in JavaScript: Sunday is 0. */
const schedule = [
  { label: "Tue — Thu", time: "11:30 → 23:00", days: [2, 3, 4] },
  { label: "Fri — Sat", time: "11:30 → 00:00", days: [5, 6] },
  { label: "Sunday", time: "11:30 → 21:00", days: [0] },
  { label: "Monday", time: "Griddle's resting", days: [1] },
];

const subscribe = () => () => {};

export default function Hours() {
  // The day is only known in the visitor's browser, so the server marks none.
  const today = useSyncExternalStore(
    subscribe,
    () => new Date().getDay(),
    () => -1,
  );

  return (
    <section id="hours" className={styles.section}>
      <div className={styles.sticker} aria-hidden="true">
        <span>Hot!</span>
      </div>

      <div className={styles.heading}>
        <p>The griddle is on</p>
        <h2>Hours</h2>
      </div>

      <ul className={styles.list}>
        {schedule.map((row) => {
          const isToday = row.days.includes(today);
          return (
            <li key={row.label} className={isToday ? styles.today : undefined}>
              <span className={styles.day}>
                {row.label}
                {isToday && <em>Today!</em>}
              </span>
              <span>{row.time}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
