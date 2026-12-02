"use client";

import { useEffect, useState } from "react";
import styles from "./Loader.module.css";
import { isSceneReady, markRevealed } from "./store";

/** Long enough to watch the burger stack, even on a fast connection. */
const MIN_TIME = 1900;
/** Never trap the visitor, even if the 3D scene fails to start. */
const MAX_TIME = 7000;
/** Matches the curtain's transition in the stylesheet. */
const EXIT_TIME = 900;

const messages = [
  "Heating the griddle",
  "Smashing the patty",
  "Melting the cheese",
  "Piling it high",
];

/** Top of the burger first, with the order in which each layer drops. */
const layers = [
  { name: styles.crown, order: 5 },
  { name: styles.tomato, order: 4 },
  { name: styles.greens, order: 3 },
  { name: styles.cheese, order: 2 },
  { name: styles.patty, order: 1 },
  { name: styles.base, order: 0 },
];

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [gone, setGone] = useState(false);
  const leaving = progress >= 100;

  useEffect(() => {
    if (leaving) return;
    const start = performance.now();
    let fontsReady = false;
    document.fonts.ready.then(() => (fontsReady = true));
    document.body.style.overflow = "hidden";

    const timer = setInterval(() => {
      const elapsed = performance.now() - start;
      const done =
        elapsed > MAX_TIME ||
        (elapsed > MIN_TIME && fontsReady && isSceneReady());
      setProgress((p) =>
        done
          ? Math.min(p + 6, 100)
          : Math.max(p, Math.min((elapsed / MIN_TIME) * 90, 90)),
      );
    }, 40);

    return () => clearInterval(timer);
  }, [leaving]);

  useEffect(() => {
    if (!leaving) return;
    // Hold on the full bar for a beat, then lift the curtain.
    const lift = setTimeout(() => {
      document.body.style.overflow = "";
      document.documentElement.dataset.ready = "";
      markRevealed();
    }, 250);
    const remove = setTimeout(() => setGone(true), 250 + EXIT_TIME);
    return () => {
      clearTimeout(lift);
      clearTimeout(remove);
    };
  }, [leaving]);

  if (gone) return null;

  const percent = Math.round(progress);
  const message =
    messages[Math.min(Math.floor(progress / 25), messages.length - 1)];

  return (
    <div
      className={`${styles.loader} ${leaving ? styles.leaving : ""}`}
      data-loader=""
    >
      <noscript>
        <style>{"[data-loader] { display: none !important; }"}</style>
      </noscript>

      <div className={styles.content}>
        <div className={styles.burger} aria-hidden="true">
          {layers.map((layer) => (
            <span
              key={layer.order}
              className={layer.name}
              style={{ animationDelay: `${layer.order * 0.2}s` }}
            />
          ))}
        </div>
        <div className={styles.shadow} aria-hidden="true" />

        <p className={styles.brand} aria-hidden="true">
          {[..."PILED"].map((letter, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.09}s` }}>
              {letter}
            </span>
          ))}
        </p>

        <div
          className={styles.track}
          role="progressbar"
          aria-label="Loading"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className={styles.bar} style={{ scale: `${progress / 100} 1` }} />
        </div>

        <p className={styles.status}>
          <span>{message}…</span>
          <span>{percent}%</span>
        </p>
      </div>
    </div>
  );
}
