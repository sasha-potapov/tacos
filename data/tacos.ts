export type Taco = {
  slug: string;
  name: string;
  description: string;
  /** Toppings featured for this taco, in the order they should be shown. */
  toppings: string[];
  /** Subset of `toppings` that is switched on by default. */
  defaultToppings: string[];
  price: number;
  tag?: "Popular" | "Spicy" | "Vegetarian" | "New";
  image: string;
};

/**
 * The full topping catalog. Every taco is built from this list: its own
 * `toppings` are shown first (with `defaultToppings` pre-selected), and any
 * remaining toppings can still be added as extras at order time.
 */
export const allToppings: string[] = [
  "Cooked chicken",
  "Cooked steak",
  "Salsa",
  "Hot sauce",
  "Black pepper",
  "Cilantro",
  "Lime",
];

export const tacos: Taco[] = [
  {
    slug: "classic",
    name: "Classic taco",
    description:
      "Our everyday taco: tender cooked chicken with fresh lime and a crack of black pepper. Make it yours.",
    toppings: [
      "Cooked chicken",
      "Salsa",
      "Black pepper",
      "Cooked steak",
      "Cilantro",
      "Lime",
    ],
    defaultToppings: ["Cooked chicken", "Black pepper", "Lime"],
    price: 4.5,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "spicy",
    name: "Spicy taco",
    description:
      "Turn up the heat: cooked chicken loaded with hot sauce and black pepper, ready for more.",
    toppings: [
      "Cooked chicken",
      "Hot sauce",
      "Black pepper",
      "Salsa",
      "Cooked steak",
    ],
    defaultToppings: ["Cooked chicken", "Hot sauce", "Black pepper"],
    price: 4.75,
    tag: "Spicy",
    image:
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=900&q=80",
  },
];

/** Toppings from the catalog that a taco does not feature, offered as extras. */
export function extraToppingsFor(taco: Taco): string[] {
  return allToppings.filter((topping) => !taco.toppings.includes(topping));
}
