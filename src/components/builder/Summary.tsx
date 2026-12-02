import {
  canAdd,
  money,
  priceBreakdown,
  priceTag,
  selection,
  setPortions,
  type Burger,
  type PriceLine,
} from "./data";
import Stepper from "./Stepper";
import styles from "./Builder.module.css";

/** Everything on the burger, each with its own controls. */
export function Chosen({
  burger,
  onChange,
}: {
  burger: Burger;
  onChange: (burger: Burger) => void;
}) {
  const rows = selection(burger);
  return (
    <>
      <ul className={styles.chosen}>
        {rows.map(({ item, count }) => (
          <li key={item.id}>
            <span>
              {item.category === "bun" ? `${item.name} bun` : item.name}
            </span>
            {item.category === "bun" ? (
              <a href="#cat-bun">Change</a>
            ) : (
              <>
                <Stepper
                  label={item.name}
                  count={count}
                  canAdd={canAdd(burger, item)}
                  onChange={(next) =>
                    onChange(setPortions(burger, item.id, next))
                  }
                />
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Remove all ${item.name}`}
                  onClick={() => onChange(setPortions(burger, item.id, 0))}
                >
                  ×
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      {rows.length === 1 && (
        <p className={styles.nothing}>Just a bun so far. Add a filling!</p>
      )}
    </>
  );
}

function Lines({ lines }: { lines: PriceLine[] }) {
  return lines.map((line) => (
    <div key={line.key} className={styles.line}>
      <dt>{line.label}</dt>
      <dd>{line.amount ? money(line.amount) : priceTag(0)}</dd>
    </div>
  ));
}

export function Breakdown({ burger }: { burger: Burger }) {
  const price = priceBreakdown(burger);
  return (
    <dl className={styles.breakdown}>
      <div className={styles.group}>
        <dt>Base burger</dt>
        <dd>{money(price.base)}</dd>
      </div>

      <div className={styles.group}>
        <dt>Ingredients</dt>
        <dd>{money(price.ingredientsTotal)}</dd>
      </div>
      <Lines lines={price.main} />

      <div className={styles.group}>
        <dt>Additional toppings</dt>
        <dd>{money(price.extrasTotal)}</dd>
      </div>
      {price.extra.length ? (
        <Lines lines={price.extra} />
      ) : (
        <div className={styles.line}>
          <dt>None yet</dt>
          <dd />
        </div>
      )}

      <div className={styles.total}>
        <dt>Total</dt>
        <dd>{money(price.total)}</dd>
      </div>
    </dl>
  );
}
