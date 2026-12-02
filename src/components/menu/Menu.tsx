"use client";

import { useEffect, useRef } from "react";
import Art from "./Art";
import { items } from "./items";
import styles from "./Menu.module.css";

export default function Menu() {
  const section = useRef<HTMLElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const outer = section.current;
    const inner = pinned.current;
    const row = track.current;
    if (!outer || !inner || !row) return;
    // With reduced motion the row is simply swiped or scrolled sideways.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let distance = 0;

    function slide() {
      const scrolled = -outer!.getBoundingClientRect().top;
      const x = Math.min(Math.max(scrolled, 0), distance);
      row!.style.translate = `${-x}px 0`;
    }

    function measure() {
      distance = Math.max(row!.scrollWidth - inner!.clientWidth, 0);
      // One pixel of vertical scroll moves the cards one pixel sideways.
      outer!.style.height = `${inner!.offsetHeight + distance}px`;
      slide();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    observer.observe(row);
    window.addEventListener("scroll", slide, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", slide);
    };
  }, []);

  return (
    <section ref={section} id="menu" className={styles.section}>
      <div ref={pinned} className={styles.pinned}>
        <p className={styles.backdrop} aria-hidden="true">
          Menu
        </p>

        <div className={styles.heading}>
          <p>The menu</p>
          <h2>
            Six good reasons
            <br />
            to get messy.
          </h2>
        </div>

        <ul ref={track} className={styles.track}>
          {items.map((item, i) => (
            <li
              key={item.name}
              className={`${styles.card} ${styles[item.color]}`}
            >
              <span className={styles.index}>0{i + 1}</span>
              <span className={styles.price}>${item.price}</span>
              <div className={styles.art}>
                <Art fillings={item.fillings} />
              </div>
              <h3>{item.name}</h3>
              <p>{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
