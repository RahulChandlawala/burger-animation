export type Filling =
  | "patty"
  | "cheese"
  | "greens"
  | "tomato"
  | "bacon"
  | "sauce";

export type MenuItem = {
  name: string;
  note: string;
  price: number;
  color: "orange" | "yellow" | "teal" | "cream" | "ink";
  /** Layers between the buns, top first. Leave empty for sides. */
  fillings: Filling[];
};

export const items: MenuItem[] = [
  {
    name: "The Original",
    note: "One pressed patty, cheese, pickles and our house sauce.",
    price: 11,
    color: "orange",
    fillings: ["greens", "tomato", "cheese", "patty"],
  },
  {
    name: "Twin Stack",
    note: "Two patties and two slices of cheese. No half measures.",
    price: 15,
    color: "yellow",
    fillings: ["cheese", "patty", "cheese", "patty"],
  },
  {
    name: "Smoke Signal",
    note: "Crisp bacon, smoked cheese and sweet onion relish.",
    price: 16,
    color: "teal",
    fillings: ["sauce", "bacon", "cheese", "patty"],
  },
  {
    name: "Garden Party",
    note: "Crispy mushroom patty, slaw and chilli mayo.",
    price: 13,
    color: "cream",
    fillings: ["greens", "tomato", "sauce", "patty"],
  },
  {
    name: "Skyscraper",
    note: "Three patties tall. Bring a friend, or don't.",
    price: 21,
    color: "ink",
    fillings: ["greens", "cheese", "patty", "cheese", "patty", "patty"],
  },
  {
    name: "Fries & Shake",
    note: "Skin-on fries with a thick vanilla shake.",
    price: 9,
    color: "orange",
    fillings: [],
  },
];
