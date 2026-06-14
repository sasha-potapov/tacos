export type Taco = {
  slug: string;
  name: string;
  description: string;
  toppings: string[];
  price: number;
  tag?: "Popular" | "Spicy" | "Vegetarian" | "New";
  image: string;
};

export const tacos: Taco[] = [
  {
    slug: "baja-fish",
    name: "Baja Fish",
    description:
      "Beer-battered cod, crisp cabbage slaw, and a squeeze of lime.",
    toppings: ["Beer-battered cod", "Cabbage slaw", "Chipotle crema", "Pico de gallo", "Lime"],
    price: 4.5,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "carne-asada",
    name: "Carne Asada",
    description:
      "Grilled steak with charred onions and a bright salsa verde.",
    toppings: ["Grilled steak", "Charred onions", "Cilantro", "Salsa verde"],
    price: 4.75,
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "al-pastor",
    name: "Al Pastor",
    description:
      "Marinated pork with caramelized pineapple and white onion.",
    toppings: ["Marinated pork", "Pineapple", "White onion", "Cilantro"],
    price: 4.5,
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1611250188496-e966043a0629?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "spicy-shrimp",
    name: "Spicy Shrimp",
    description:
      "Pan-seared shrimp tossed in chipotle mayo with crunchy cabbage.",
    toppings: ["Pan-seared shrimp", "Chipotle mayo", "Cabbage", "Lime"],
    price: 5.25,
    tag: "Spicy",
    image:
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "black-bean-avocado",
    name: "Black Bean & Avocado",
    description:
      "Slow-cooked black beans, creamy avocado, and pickled red onion.",
    toppings: ["Black beans", "Avocado", "Pickled red onion", "Queso fresco"],
    price: 3.95,
    tag: "Vegetarian",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "chicken-tinga",
    name: "Chicken Tinga",
    description:
      "Shredded chicken simmered in smoky tomato-chipotle sauce.",
    toppings: ["Shredded chicken", "Tomato-chipotle sauce", "Lettuce", "Crema"],
    price: 4.25,
    image:
      "https://images.unsplash.com/photo-1607109280393-cefbb13ba6d5?auto=format&fit=crop&w=900&q=80",
  },
];
