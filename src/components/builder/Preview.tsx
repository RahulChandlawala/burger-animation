import type { CSSProperties } from "react";
import { describe, selection, type Burger } from "./data";
import {
  BOTTOM_BUN_HEIGHT,
  BottomBun,
  Filling,
  layerHeight,
  TOP_BUN_HEIGHT,
  TopBun,
} from "./Layer";
import styles from "./Preview.module.css";

/** Where each ingredient belongs, from the bottom bun upwards. */
const order = [
  "veg-lettuce",
  "veg-tomato",
  "protein",
  "add-bacon",
  "add-egg",
  "add-avocado",
  "veg-mushrooms",
  "add-crispy",
  "veg-onion",
  "veg-pickles",
  "veg-jalapenos",
  "sauce",
];

type Piece = { key: string; id: string };

function portionsOf(burger: Burger, match: (id: string) => boolean): Piece[] {
  return selection(burger)
    .filter(({ item }) => match(item.id))
    .flatMap(({ item, count }) =>
      Array.from({ length: count }, (_, i) => ({
        key: `${item.id}-${i}`,
        id: item.id,
      })),
    );
}

/** Shares the cheese out so each slice sits on a patty. */
function protein(burger: Burger): Piece[] {
  const patties = portionsOf(burger, (id) => id.startsWith("patty"));
  const slices = portionsOf(burger, (id) => id.startsWith("cheese"));
  if (patties.length === 0) return slices;
  return patties.flatMap((patty, i) => [
    patty,
    ...slices.filter((_, s) => s % patties.length === i),
  ]);
}

function fillings(burger: Burger) {
  return order.flatMap((slot) => {
    if (slot === "protein") return protein(burger);
    if (slot === "sauce") {
      return portionsOf(burger, (id) => id.startsWith("sauce"));
    }
    return portionsOf(burger, (id) => id === slot);
  });
}

const WIDTH = 340;
const HEIGHT = 420;
const ROOM = 380;

export default function Preview({
  burger,
  apart = false,
  still = false,
}: {
  burger: Burger;
  apart?: boolean;
  /** No falling layers, for summaries and cart pictures. */
  still?: boolean;
}) {
  const pieces = fillings(burger);
  const gap = apart ? 22 : 0;

  // How far above the bottom of the stack each filling sits.
  const rises: number[] = [];
  let top = BOTTOM_BUN_HEIGHT + gap;
  for (const piece of pieces) {
    rises.push(top);
    top += layerHeight(piece.id) + gap;
  }
  // Even with nothing inside, the lid floats a little to invite a filling.
  const lid = pieces.length === 0 ? top + 26 : top;
  const total = lid + TOP_BUN_HEIGHT;
  const scale = Math.min(1, ROOM / total);

  const move = (y: number): CSSProperties => ({
    transform: `translate(0px, ${-y}px)`,
  });

  return (
    <svg
      className={`${styles.preview} ${still ? styles.still : ""}`}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Your burger: ${describe(burger)}`}
    >
      <g
        className={styles.stack}
        style={{
          transform: `translate(${WIDTH / 2}px, ${(HEIGHT + total * scale) / 2 - 4}px) scale(${scale})`,
        }}
      >
        <ellipse cx="0" cy="8" rx="140" ry="12" fill="rgb(40 0 10 / 0.28)" />
        <g key={`bottom-${burger.bun}`} className={styles.drop}>
          <BottomBun id={burger.bun} />
        </g>
        {pieces.map((piece, i) => (
          <g key={piece.key} className={styles.layer} style={move(rises[i])}>
            <g className={styles.drop}>
              <Filling id={piece.id} />
            </g>
          </g>
        ))}
        <g className={styles.layer} style={move(lid)}>
          <g key={burger.bun} className={styles.drop}>
            <TopBun id={burger.bun} />
          </g>
        </g>
      </g>
    </svg>
  );
}
