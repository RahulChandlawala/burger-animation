"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./Anatomy.module.css";
import { layersAt, steps } from "./steps";

const AnatomyScene = dynamic(() => import("./AnatomyScene"), { ssr: false });

export default function Anatomy() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    function update() {
      const box = element!.getBoundingClientRect();
      const distance = box.height - window.innerHeight;
      const p = Math.min(Math.max(-box.top / distance, 0), 1);
      progress.current = p;
      if (bar.current) bar.current.style.scale = `${p} 1`;
      const landed = layersAt(p);
      setCurrent(Math.ceil(landed - 0.001) - 1);
      setDone(landed >= steps.length);
    }

    const first = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(element);

    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={section} id="anatomy" className={styles.section}>
      <div className={styles.pinned}>
        <div className={styles.scene}>
          <AnatomyScene progress={progress} active={onScreen} />
        </div>

        <div className={styles.heading}>
          <p>The anatomy · {steps.length} layers</p>
          <h2>
            Every layer
            <br />
            earns its spot.
          </h2>
        </div>

        <div className={styles.body}>
          <ol className={`${styles.list} ${done ? styles.hidden : ""}`}>
            {steps.map((step, i) => (
              <li
                key={step.name}
                className={
                  i === current
                    ? styles.current
                    : i < current
                      ? styles.landed
                      : undefined
                }
              >
                <span className={styles.number}>0{i + 1}</span>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.note}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={`${styles.finale} ${done ? "" : styles.hidden}`}>
            <p>Fully piled</p>
            <h3>The original.</h3>
            <p>{steps.length} layers. Grab a napkin.</p>
          </div>
        </div>

        <div className={styles.track}>
          <div ref={bar} className={styles.bar} />
        </div>
      </div>
    </section>
  );
}
