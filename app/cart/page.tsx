"use client";
import React from "react";
import useCart from "../../hooks/useCart";
import CartItem from "../../components/CartItem";
import CartSummary from "../../components/CartSummary";

export default function CartPage() {
  const { cart } = useCart();

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Your Cart</h1>
      {cart.items.length === 0 ? (
        <div className="text-center py-20 text-gray-400 text-lg">
          Your cart is empty. Go add something awesome!
        </div>
      ) : (
        <>
          <div className="mb-6">
            {cart.items.map((item) => (
              <CartItem key={item.productId} item={item} />
            ))}
          </div>
          <CartSummary />
        </>
      )}
    </main>
  );
}
