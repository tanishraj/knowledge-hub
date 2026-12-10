import { getProducts } from "@/features/products/services/product.service";
import ProductCard from "./product-card";
import { Product } from "@/features/products/types/product";

export default async function ProductsList() {
  const products: Product[] = await getProducts({ limit: 8 });

  return (
    <div className="flex flex-wrap gap-5">
      {products.length <= 0 ?
        <div>No data available</div>
      : products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      }
    </div>
  );
}
