import "server-only";
import { products } from "@/features/products/data/mock/products";
import type { Product } from "@/features/products/types/product";

interface FindAllOptions {
  limit?: number;
  offset?: number;
}

export async function findAll({
  limit,
  offset = 0,
}: FindAllOptions = {}): Promise<Product[]> {
  return products.slice(
    offset,
    limit === undefined ? undefined : offset + limit,
  );
}

export async function findBySlug(slug: string): Promise<Product | null> {
  return products.find((product) => product.slug === slug) ?? null;
}

export async function findByCategory(categoryId: string): Promise<Product[]> {
  return products.filter((product) => product.categoryId === categoryId);
}
