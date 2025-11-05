export type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  basePrice: number;
  availableIn: string[]; // list of country codes
  modifiers?: { label: string; price: number }[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "Croissant Classic",
    description: "Buttery French pastry baked fresh every morning.",
    image: "../../public/images/Italian-croissants-15-500x500.jpg",
    basePrice: 12000,
    availableIn: ["UZB", "KAZ", "GEO", "UKR"],
    modifiers: [
      { label: "Add Chocolate", price: 2000 },
      { label: "Add Almond Cream", price: 2500 },
    ],
  },
  {
    id: 2,
    name: "Matcha Latte",
    description: "Creamy latte with premium Japanese matcha.",
    image: "../../public/images/warm-green-tea-latte-healthy.jpg",
    basePrice: 18000,
    availableIn: ["UZB", "CHN", "KAZ"],
  },
];
