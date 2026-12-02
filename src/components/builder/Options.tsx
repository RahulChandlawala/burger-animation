import {
  byId,
  canAdd,
  categories,
  ingredients,
  money,
  priceTag,
  setPortions,
  type Burger,
  type Category,
  type Ingredient,
} from "./data";
import { Thumbnail } from "./Layer";
import Stepper from "./Stepper";
import styles from "./Builder.module.css";

type Props = {
  burger: Burger;
  onChange: (burger: Burger) => void;
};

function Card({ item, burger, onChange }: Props & { item: Ingredient }) {
  const isBun = item.category === "bun";
  const count = isBun
    ? Number(burger.bun === item.id)
    : (burger.portions[item.id] ?? 0);
  const selected = count > 0;
  const full = !selected && !isBun && !canAdd(burger, item);

  function toggle() {
    if (isBun) onChange({ ...burger, bun: item.id });
    else onChange(setPortions(burger, item.id, selected ? 0 : 1));
  }

  return (
    <li className={`${styles.card} ${selected ? styles.selected : ""}`}>
      <button
        type="button"
        className={styles.pick}
        aria-pressed={selected}
        disabled={full}
        onClick={toggle}
      >
        <span className={styles.check} aria-hidden="true">
          {selected ? "✓" : "+"}
        </span>
        {item.premium && <span className={styles.premium}>Premium</span>}
        <span className={styles.thumb}>
          <Thumbnail id={item.id} />
        </span>
        <span className={styles.name}>{item.name}</span>
        <span className={styles.price}>
          {isBun && item.price === 0 ? "Included" : priceTag(item.price)}
        </span>
      </button>

      {selected && !isBun && (
        <Stepper
          label={item.name}
          count={count}
          canAdd={canAdd(burger, item)}
          onChange={(next) => onChange(setPortions(burger, item.id, next))}
        />
      )}
    </li>
  );
}

/** Shortcut that adds one more of the patty or cheese already chosen. */
function Extra({
  kind,
  burger,
  onChange,
}: Props & { kind: "patty" | "cheese" }) {
  const chosen = ingredients.filter(
    (item) => item.category === kind && burger.portions[item.id],
  );
  const target = chosen.find((item) => canAdd(burger, item));
  const shown = target ?? chosen[0];
  const example = shown?.id ?? (kind === "patty" ? "patty-beef" : "cheese-cheddar");

  let note = `Pick a ${kind} first`;
  if (shown) note = target ? `One more ${shown.name}` : "That's the limit";

  return (
    <li className={styles.card}>
      <button
        type="button"
        className={styles.pick}
        disabled={!target}
        onClick={() =>
          target &&
          onChange(
            setPortions(burger, target.id, burger.portions[target.id] + 1),
          )
        }
      >
        <span className={styles.check} aria-hidden="true">
          +
        </span>
        <span className={styles.thumb}>
          <Thumbnail id={byId.get(example)!.id} />
        </span>
        <span className={styles.name}>Extra {kind}</span>
        <span className={styles.price}>
          {target ? `+${money(target.price)}` : "—"}
        </span>
        <span className={styles.note}>{note}</span>
      </button>
    </li>
  );
}

function Section({ category, burger, onChange }: Props & { category: Category }) {
  return (
    <section
      id={`cat-${category.id}`}
      className={styles.section}
      aria-labelledby={`title-${category.id}`}
    >
      <div className={styles.sectionHead}>
        <h2 id={`title-${category.id}`}>{category.label}</h2>
        <p>{category.hint}</p>
      </div>
      <ul className={styles.cards}>
        {category.id === "addon" && (
          <>
            <Extra kind="patty" burger={burger} onChange={onChange} />
            <Extra kind="cheese" burger={burger} onChange={onChange} />
          </>
        )}
        {ingredients
          .filter((item) => item.category === category.id)
          .map((item) => (
            <Card
              key={item.id}
              item={item}
              burger={burger}
              onChange={onChange}
            />
          ))}
      </ul>
    </section>
  );
}

export default function Options({ burger, onChange }: Props) {
  return categories.map((category) => (
    <Section
      key={category.id}
      category={category}
      burger={burger}
      onChange={onChange}
    />
  ));
}
