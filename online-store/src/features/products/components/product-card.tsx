import Image from "next/image";
import Link from "next/link";
import { CURRENCY_SYMBOL, centsToDollar } from "@/lib/money";
import { Product } from "@/features/products/types/product";
import AddToCartButton from "@/features/cart/components/add-to-cart-button";

const fallbackImageURL = "https://wisepim.com/integrations/shopify-square.webp";

export default function ProductCard({
  product,
  ...restProps
}: {
  product: Product;
}) {
  const defaultVariant =
    product.variants.find((variant) => variant.stock > 0) ??
    product.variants[0];

  return (
    <article
      className="relative isolate flex flex-col gap-5 bg-gray-100 p-4"
      {...restProps}
    >
      <Link
        href={{
          pathname: `/products/${product.slug}`,
          query: {
            Color: defaultVariant?.color ?? product.color,
            Size: defaultVariant?.size ?? undefined,
          },
        }}
        aria-label={`View ${product.name}`}
        className="absolute inset-0 z-1 focus-visible:outline-2 focus-visible:outline-offset-2"
      />
      <div className="flex flex-col gap-5">
        <div className="relative bg-white">
          <Image
            src={product.image ?? fallbackImageURL}
            height={500}
            width={300}
            alt={product.name}
            className="h-100 w-75 object-contain"
          />
          <div className="absolute -bottom-4 right-1 z-2">
            <AddToCartButton product={product} />
          </div>
        </div>

        <div className="font-semibold flex flex-col items-start gap-2">
          <div>{product.name}</div>
          <div className="bg-amber-500 px-2 rounded-full">
            {CURRENCY_SYMBOL[product.currency]} {centsToDollar(product.price)}
          </div>
        </div>
      </div>
    </article>
  );
}
