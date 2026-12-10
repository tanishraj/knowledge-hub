import ProductCard from "@/features/products/components/product-card";
import { getProducts } from "@/features/products/services/product.service";

export default async function AllCollectionsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-4 flex flex-1 flex-col">
      <div className="flex flex-wrap gap-5">
        {products.length <= 0 ?
          <div>No data available</div>
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        }
      </div>
    </div>
  );
}
