import Link from "next/link";
import Cart from "@/features/cart/components/cart";

export default function Header() {
  return (
    <div className="sticky top-0 z-10 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center space-x-4">
        <Link href="/">
          <h1 className="text-2xl font-bold">ONLINE STORE</h1>
        </Link>
        <div className="text-gray-200">|</div>
        <nav className="flex flex-1 items-center justify-between space-x-4">
          <ul className="flex space-x-4">
            <li>
              <Link href="/collections/all">Shop</Link>
            </li>
          </ul>
          <Cart />
        </nav>
      </div>
    </div>
  );
}
