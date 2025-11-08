import React from "react";
import Link from "next/link";
import useCart from "../hooks/useCart";

const Navbar: React.FC = () => {
  const { cart } = useCart();
  const totalItems = cart.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 bg-blue-600 text-white shadow">
      <Link href="/" className="text-2xl font-extrabold tracking-tight">
        Nexora E‑Com
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/cart" className="flex items-center gap-1 hover:underline">
          <span>Cart</span>
          <span className="rounded bg-white text-blue-600 px-2 text-sm ml-1">
            {totalItems}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
