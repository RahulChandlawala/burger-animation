"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { addToCart, cartTotals, useCart } from "./cart";
import {
  categories,
  countIn,
  emptyBurger,
  money,
  priceBreakdown,
  selection,
  type Burger,
  type CategoryId,
} from "./data";
import { Cart, Review } from "./Dialogs";
import Options from "./Options";
import Preview from "./Preview";
import { Breakdown, Chosen } from "./Summary";
import styles from "./Builder.module.css";

/** Which category is currently under the sticky tabs. */
function useActiveCategory() {
  const [active, setActive] = useState<CategoryId>("bun");

  useEffect(() => {
    function update() {
      const line = window.innerHeight * 0.55;
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current: CategoryId = "bun";
      for (const { id } of categories) {
        const top = document
          .getElementById(`cat-${id}`)
          ?.getBoundingClientRect().top;
        if (top !== undefined && (top < line || atEnd)) current = id;
      }
      setActive(current);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return active;
}

export default function Builder() {
  const [burger, setBurger] = useState<Burger>(emptyBurger);
  const [apart, setApart] = useState(false);
  const [dialog, setDialog] = useState<"review" | "cart" | null>(null);
  const cart = useCart();
  const active = useActiveCategory();

  // On phones the tabs scroll sideways, so keep the current one in sight.
  useEffect(() => {
    const tab = document.querySelector<HTMLElement>(`a[href="#cat-${active}"]`);
    const row = tab?.parentElement;
    if (!tab || !row) return;
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const { total } = priceBreakdown(burger);
  const hasFilling = selection(burger).length > 1;
  const pristine = !hasFilling && burger.bun === emptyBurger.bun;

  const reviewButton = (
    <button
      type="button"
      className={styles.primary}
      disabled={!hasFilling}
      onClick={() => setDialog("review")}
    >
      {hasFilling ? "Review & add to cart" : "Add a filling to continue"}
    </button>
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span aria-hidden="true">←</span> PILED
        </Link>
        <h1>Build your burger</h1>
        <button
          type="button"
          className={styles.cartButton}
          onClick={() => setDialog("cart")}
        >
          Cart
          <span>{cartTotals(cart).count}</span>
        </button>
      </header>

      <main className={styles.layout}>
        <div className={styles.stage}>
          <div className={styles.canvas}>
            <Preview burger={burger} apart={apart} />
            <p className={styles.tag} aria-live="polite">
              {money(total)}
            </p>
            <div className={styles.tools}>
              <button
                type="button"
                aria-pressed={apart}
                onClick={() => setApart(!apart)}
              >
                {apart ? "Stack it" : "Pull apart"}
              </button>
              <button
                type="button"
                disabled={pristine}
                onClick={() => setBurger(emptyBurger)}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className={styles.menu}>
          <nav className={styles.tabs} aria-label="Ingredient categories">
            {categories.map((category) => {
              const count =
                category.id === "bun" ? 0 : countIn(burger, category.id);
              return (
                <a
                  key={category.id}
                  href={`#cat-${category.id}`}
                  aria-current={active === category.id ? "true" : undefined}
                >
                  {category.label}
                  {count > 0 && <span>{count}</span>}
                </a>
              );
            })}
          </nav>
          <Options burger={burger} onChange={setBurger} />
        </div>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 id="summary-title">Your burger</h2>
          <Chosen burger={burger} onChange={setBurger} />
          <Breakdown burger={burger} />
          {reviewButton}
        </aside>
      </main>

      {/* On narrower screens the total and the button stay within reach. */}
      <div className={styles.bar}>
        <p>
          <span>Total</span>
          <b>{money(total)}</b>
        </p>
        {reviewButton}
      </div>

      {dialog === "review" && (
        <Review
          burger={burger}
          onClose={() => setDialog(null)}
          onConfirm={(name) => {
            addToCart(name, burger);
            setBurger(emptyBurger);
            setDialog("cart");
          }}
        />
      )}
      {dialog === "cart" && <Cart onClose={() => setDialog(null)} />}
    </div>
  );
}
