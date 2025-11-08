import React from "react";
import useCart from "../hooks/useCart";

const CartSummary: React.FC = () => {
  const { cart, clearCart } = useCart();
  return (
    <div className="w-full border-t mt-6 pt-4 text-right">
      <div className="font-bold mb-2">
        Subtotal: <span className="text-blue-600">₹{cart.total}</span>
      </div>
      <button
        className="bg-green-600 px-5 py-2 rounded text-white text-sm mr-2"
        onClick={() => alert("Checkout success!")}
      >
        Checkout
      </button>
      <button
        className="bg-red-500 px-4 py-2 rounded text-white text-sm"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </div>
  );
};

export default CartSummary;
