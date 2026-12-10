import { getProducts } from "../services/product.service";
import { Product } from "../types/product";
import ProductCard from "./product-card";

export interface RelatedProductsProps {
  categoryId: Product["categoryId"];
}

export default async function RelatedProducts({
  categoryId,
}: RelatedProductsProps) {
  console.log({ categoryId });
  const productsList = await getProducts();

  const relatedProductList = productsList
    .filter((product) => product.categoryId === categoryId)
    .slice(0, 4);

  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-2xl font-bold">Related Products</h1>
      <div className="flex flex-1">
        {relatedProductList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
