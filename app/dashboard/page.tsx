"use client";
import React, { useEffect, useState } from "react";
import useProducts from "@/hooks/useProducts";
import ProductGrid from "@/components/ProductGrid";
import Link from "next/link";

export default function Dashboard() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );
  const { products, loading, error } = useProducts();

  useEffect(() => {
    const data = localStorage.getItem("nexora_user");
    if (data) setUser(JSON.parse(data));
  }, []);

  if (!user) {
    return <div className="text-center mt-16">You need to sign in.</div>;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <div className="max-w-lg mx-auto mb-10 text-center">
        <h1 className="text-2xl font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-gray-600 mb-4">Your email: {user.email}</p>
        <Link
          href="/cart"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded font-semibold mb-6"
        >
          Go to Your Cart
        </Link>
      </div>
      <h2 className="text-3xl font-bold my-6 text-center">Featured Products</h2>
      {loading && <div className="text-center py-8">Loading...</div>}
      {error && <div className="text-center text-red-600 py-4">{error}</div>}
      {!loading && !error && <ProductGrid products={products} />}
    </main>
  );
}
