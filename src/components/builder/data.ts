/** Ingredients and pricing for the burger builder. Prices are in cents. */

export type CategoryId =
  | "bun"
  | "patty"
  | "cheese"
  | "veg"
  | "sauce"
  | "addon";

export type Category = {
  id: CategoryId;
  label: string;
  hint: string;
  /** Most portions allowed across the whole category. */
  limit?: number;
};

export type Ingredient = {
  id: string;
  category: CategoryId;
  name: string;
  price: number;
  /** Most portions of this one ingredient. */
  max: number;
  premium?: boolean;
};

/** Covers pressing, toasting and wrapping, with a classic bun. */
export const BASE_PRICE = 350;
export const DEFAULT_BUN = "bun-classic";

export const categories: Category[] = [
  { id: "bun", label: "Buns", hint: "Pick one" },
  { id: "patty", label: "Patties", hint: "Up to 4 in total", limit: 4 },
  { id: "cheese", label: "Cheese", hint: "Up to 4 slices", limit: 4 },
  { id: "veg", label: "Vegetables", hint: "Up to 2 portions of each" },
  { id: "sauce", label: "Sauces", hint: "Up to 3 portions in total", limit: 3 },
  { id: "addon", label: "Add-ons", hint: "Go on, treat yourself" },
];

function list(
  category: CategoryId,
  max: number,
  rows: [id: string, name: string, price: number, premium?: boolean][],
): Ingredient[] {
  return rows.map(([id, name, price, premium]) => ({
    id,
    category,
    name,
    price,
    max,
    premium,
  }));
}

export const ingredients: Ingredient[] = [
  ...list("bun", 1, [
    [DEFAULT_BUN, "Classic", 0],
    ["bun-sesame", "Sesame", 50],
    ["bun-wheat", "Whole wheat", 60],
    ["bun-brioche", "Brioche", 100, true],
    ["bun-pretzel", "Pretzel", 120, true],
  ]),
  ...list("patty", 3, [
    ["patty-veggie", "Veggie", 250],
    ["patty-paneer", "Paneer", 300],
    ["patty-chicken", "Crispy chicken", 320],
    ["patty-beef", "Beef", 350],
    ["patty-plant", "Plant-based", 450, true],
    ["patty-lamb", "Lamb", 480, true],
  ]),
  ...list("cheese", 3, [
    ["cheese-american", "American", 90],
    ["cheese-cheddar", "Cheddar", 100],
    ["cheese-mozzarella", "Mozzarella", 120],
    ["cheese-pepperjack", "Pepper jack", 120],
    ["cheese-blue", "Blue cheese", 180, true],
  ]),
  ...list("veg", 2, [
    ["veg-lettuce", "Lettuce", 30],
    ["veg-tomato", "Tomato", 40],
    ["veg-onion", "Red onion", 30],
    ["veg-pickles", "Pickles", 30],
    ["veg-jalapenos", "Jalapeños", 50],
    ["veg-mushrooms", "Mushrooms", 90, true],
  ]),
  ...list("sauce", 2, [
    ["sauce-ketchup", "Ketchup", 0],
    ["sauce-mustard", "Mustard", 20],
    ["sauce-mayo", "Mayonnaise", 30],
    ["sauce-bbq", "BBQ", 40],
    ["sauce-chipotle", "Chipotle", 60],
    ["sauce-spicy", "Spicy mayo", 60],
  ]),
  ...list("addon", 2, [
    ["add-crispy", "Crispy onions", 100],
    ["add-egg", "Fried egg", 150],
    ["add-bacon", "Bacon", 200, true],
    ["add-avocado", "Avocado", 220, true],
  ]),
];

export const byId = new Map(ingredients.map((item) => [item.id, item]));

export type Burger = {
  bun: string;
  /** Portions of everything except the bun, by ingredient id. */
  portions: Record<string, number>;
};

export const emptyBurger: Burger = { bun: DEFAULT_BUN, portions: {} };

export function money(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function priceTag(cents: number) {
  return cents === 0 ? "Free" : `+${money(cents)}`;
}

export function countIn(burger: Burger, category: CategoryId) {
  return ingredients.reduce(
    (sum, item) =>
      item.category === category ? sum + (burger.portions[item.id] ?? 0) : sum,
    0,
  );
}

export function canAdd(burger: Burger, item: Ingredient) {
  const limit = categories.find((c) => c.id === item.category)?.limit;
  return (
    (burger.portions[item.id] ?? 0) < item.max &&
    (limit === undefined || countIn(burger, item.category) < limit)
  );
}

export function setPortions(burger: Burger, id: string, count: number): Burger {
  const portions = { ...burger.portions };
  if (count > 0) portions[id] = count;
  else delete portions[id];
  return { ...burger, portions };
}

/** Everything chosen, bun first, then in menu order. */
export function selection(burger: Burger) {
  return ingredients.flatMap((item) => {
    const count =
      item.category === "bun"
        ? Number(item.id === burger.bun)
        : (burger.portions[item.id] ?? 0);
    return count > 0 ? [{ item, count }] : [];
  });
}

export type PriceLine = { key: string; label: string; amount: number };

/**
 * Splits the price into first portions and additional toppings (second and
 * later portions, plus anything from the add-ons counter).
 */
export function priceBreakdown(burger: Burger) {
  const main: PriceLine[] = [];
  const extra: PriceLine[] = [];

  for (const { item, count } of selection(burger)) {
    const name = item.category === "bun" ? `${item.name} bun` : item.name;
    if (item.category === "addon") {
      extra.push({
        key: item.id,
        label: count > 1 ? `${name} × ${count}` : name,
        amount: item.price * count,
      });
      continue;
    }
    main.push({ key: item.id, label: name, amount: item.price });
    if (count > 1) {
      extra.push({
        key: item.id,
        label: `Extra ${name.toLowerCase()} × ${count - 1}`,
        amount: item.price * (count - 1),
      });
    }
  }

  const sum = (lines: PriceLine[]) =>
    lines.reduce((total, line) => total + line.amount, 0);
  const ingredientsTotal = sum(main);
  const extrasTotal = sum(extra);

  return {
    base: BASE_PRICE,
    main,
    extra,
    ingredientsTotal,
    extrasTotal,
    total: BASE_PRICE + ingredientsTotal + extrasTotal,
  };
}

/** Short description, e.g. "Brioche bun, Beef × 2, Cheddar". */
export function describe(burger: Burger) {
  return selection(burger)
    .map(({ item, count }) => {
      const name = item.category === "bun" ? `${item.name} bun` : item.name;
      return count > 1 ? `${name} × ${count}` : name;
    })
    .join(", ");
}
