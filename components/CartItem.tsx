import React from "react";

import type { CartItem } from "../context/CartContext";
import useCart from "../hooks/useCart";

interface CartItemProps {
  item: CartItem;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { changeQty, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-3 border-b py-2">
      <img
        src={item.image}
        alt={item.name}
        className="h-12 w-12 object-contain"
      />
      <div className="flex-1">
        <div className="font-medium">{item.name}</div>
        <div className="text-xs text-gray-500">{item.tag}</div>
        <div>
          <button
            onClick={() => changeQty(item.productId, item.qty - 1)}
            disabled={item.qty <= 1}
          >
            -
          </button>
          <span className="px-3">{item.qty}</span>
          <button onClick={() => changeQty(item.productId, item.qty + 1)}>
            +
          </button>
        </div>
      </div>
      <div className="font-semibold">₹{item.price * item.qty}</div>
      <button
        onClick={() => removeFromCart(item.productId)}
        className="text-red-500 ml-3"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
