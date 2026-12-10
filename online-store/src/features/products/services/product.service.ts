import "server-only";
import * as repository from "./product.repository";

export const getProducts = repository.findAll;
export const getProductBySlug = repository.findBySlug;
export const getProductsByCategory = repository.findByCategory;

export async function getProductsOnSale() {
  return (await repository.findAll()).filter(p => p.originalPrice !== null && p.originalPrice > p.price);
}
