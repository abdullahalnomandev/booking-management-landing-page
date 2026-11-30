export type Residence = {
  id: string;
  name: string;
  description: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  price: string;
  image?: string;
};

export type NavItem = { label: string; href: string; hasMenu?: boolean };
export type Faq = { question: string; answer: string };
/** A stat line; on hover, `image` opens between `before` and `after`. */
export type Stat = {
  before: string;
  after?: string;
  image: string;
  shape: "circle" | "quarter" | "wide";
};
export type Landmark = { name: string; distance: string };
