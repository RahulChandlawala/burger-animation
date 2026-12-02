"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cartTotals, setQuantity, useCart } from "./cart";
import { describe, money, priceBreakdown, type Burger } from "./data";
import Preview from "./Preview";
import Stepper from "./Stepper";
import { Breakdown } from "./Summary";
import styles from "./Builder.module.css";

function Modal({
  title,
  className,
  onClose,
  children,
}: {
  title: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${className}`}
      aria-label={title}
      // Escape closes through React state, so the two never disagree.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.sheet}>
        <header className={styles.sheetHead}>
          <h2>{title}</h2>
          <button
            type="button"
            className={styles.remove}
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

/** The last look before the burger goes into the cart. */
export function Review({
  burger,
  onClose,
  onConfirm,
}: {
  burger: Burger;
  onClose: () => void;
  onConfirm: (name: string) => void;
}) {
  const [name, setName] = useState("");

  return (
    <Modal title="Your creation" className={styles.review} onClose={onClose}>
      <div className={styles.reviewArt}>
        <Preview burger={burger} still />
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onConfirm(name.trim() || "My burger");
        }}
      >
        <label className={styles.nameField}>
          Name your burger
          <input
            value={name}
            maxLength={30}
            placeholder="My burger"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <p className={styles.description}>{describe(burger)}</p>
        <Breakdown burger={burger} />
        <div className={styles.actions}>
          <button type="submit" className={styles.primary}>
            Add to cart · {money(priceBreakdown(burger).total)}
          </button>
          <button type="button" className={styles.secondary} onClick={onClose}>
            Keep building
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function Cart({ onClose }: { onClose: () => void }) {
  const items = useCart();
  const totals = cartTotals(items);

  return (
    <Modal title="Your cart" className={styles.drawer} onClose={onClose}>
      {items.length === 0 ? (
        <p className={styles.nothing}>Your cart is empty.</p>
      ) : (
        <>
          <ul className={styles.cartList}>
            {items.map((entry) => (
              <li key={entry.uid}>
                <div className={styles.cartArt}>
                  <Preview burger={entry.burger} still />
                </div>
                <div>
                  <h3>{entry.name}</h3>
                  <p>{describe(entry.burger)}</p>
                  <div className={styles.cartRow}>
                    <Stepper
                      label={entry.name}
                      count={entry.quantity}
                      canAdd={entry.quantity < 20}
                      onChange={(next) => setQuantity(entry.uid, next)}
                    />
                    <b>
                      {money(
                        priceBreakdown(entry.burger).total * entry.quantity,
                      )}
                    </b>
                    <button
                      type="button"
                      className={styles.link}
                      onClick={() => setQuantity(entry.uid, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.cartTotal}>
            <span>
              {totals.count} {totals.count === 1 ? "burger" : "burgers"}
            </span>
            <b>{money(totals.price)}</b>
          </p>
          <p className={styles.checkout}>
            Online checkout isn’t open yet. Show this cart at the counter to
            order.
          </p>
        </>
      )}
      <button type="button" className={styles.secondary} onClick={onClose}>
        {items.length ? "Build another" : "Start building"}
      </button>
    </Modal>
  );
}
