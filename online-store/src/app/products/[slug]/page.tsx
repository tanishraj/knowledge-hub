import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetails from "@/features/products/components/product-details";
import { getProductBySlug } from "@/features/products/services/product.service";
import Spinner from "@/components/ui/spinner";
import RelatedProducts from "@/features/products/components/related-products";

type ProductDetailsPageProps = { params: Promise<{ slug: string }> };

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <main className="flex flex-1 border-b border-gray-200">
      <Suspense fallback={<Spinner />}>
        <ProductDetailsContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-gray-200">
        <div className="container mx-auto grid gap-10 px-4 py-10 md:grid-cols-2 ">
          <div className="flex aspect-square items-center justify-center bg-gray-50 p-6">
            {product.image ?
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-contain"
              />
            : <p className="text-gray-600">Product image unavailable</p>}
          </div>
          <ProductDetails product={product} />
        </div>
      </div>
      <div className="container mx-auto px-4 py-10 md:grid-cols-2">
        <RelatedProducts categoryId={product.categoryId} />
      </div>
    </div>
  );
}
