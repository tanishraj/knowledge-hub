export type ProductSize = "XS" | "SM" | "MD" | "LG" | "XL";

export interface ProductVariant {
  id: string;
  color: string;
  size: ProductSize | null;
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  categoryId: string;
  color: string;
  price: number;
  originalPrice: number | null;
  currency: "USD";
  image: string | null;
  variants: ProductVariant[];
}
