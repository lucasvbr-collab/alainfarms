export type ProductId =
  | "apple-juice"
  | "orange-juice"
  | "pineapple-juice"
  | "mango-grape"
  | "camelait-full"
  | "camel-lowfat";

export type Product = {
  id: ProductId;
  /** Public path; run `npm run sync-products` to copy from ../imagens */
  image: string;
  nameKey: string;
  descKey: string;
};

export const products: Product[] = [
  {
    id: "apple-juice",
    image: "/products/apple-juice.png",
    nameKey: "items.appleJuice.name",
    descKey: "items.appleJuice.desc",
  },
  {
    id: "orange-juice",
    image: "/products/orange-juice.png",
    nameKey: "items.orangeJuice.name",
    descKey: "items.orangeJuice.desc",
  },
  {
    id: "pineapple-juice",
    image: "/products/pineapple-juice.png",
    nameKey: "items.pineappleJuice.name",
    descKey: "items.pineappleJuice.desc",
  },
  {
    id: "mango-grape",
    image: "/products/mango-grape.png",
    nameKey: "items.mangoGrape.name",
    descKey: "items.mangoGrape.desc",
  },
  {
    id: "camelait-full",
    image: "/products/camelait-full.png",
    nameKey: "items.camelaitFull.name",
    descKey: "items.camelaitFull.desc",
  },
  {
    id: "camel-lowfat",
    image: "/products/camel-lowfat.png",
    nameKey: "items.camelLowfat.name",
    descKey: "items.camelLowfat.desc",
  },
];
