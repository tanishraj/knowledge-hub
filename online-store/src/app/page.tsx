import ProductsList from "@/features/products/components/products";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col items-center justify-center gap-1 my-30 text-center">
            <h1 className="text-4xl font-bold">
              A Storefront Built on Vercel Shop
            </h1>
            <p>Agent-ready commerce, powered by Shopify, Next, and Eve.</p>
          </div>
        </div>
      </div>
      <div className="wrapper border-b border-gray-200">
        <div className="container mx-auto flex flex-col gap-5 px-4 py-20">
          <div className="flex gap-5 items-center justify-between">
            <h1 className="text-4xl font-bold">Products</h1>
            <Link
              href="/"
              className="text-gray-500 hover:text-gray-700 hover:underline"
            >
              View All
            </Link>
          </div>
          <ProductsList />
        </div>
      </div>
    </div>
  );
}
