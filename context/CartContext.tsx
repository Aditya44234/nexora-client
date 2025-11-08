// context/CartContext.tsx
"use client"
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface Product {
  productId: string;
  name: string;
  price: number;
  image: string;
  tag: string;
  description?: string;
  category?: string;
  rating?: { rate: number; count: number };
}

export interface CartItem extends Product {
  qty: number;
}

interface CartState {
  items: CartItem[];
  total: number;
}

interface CartContextType {
  cart: CartState;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  changeQty: (productId: string, qty: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType>({
  cart: { items: [], total: 0 },
  addToCart: () => {},
  removeFromCart: () => {},
  changeQty: () => {},
  clearCart: () => {},
});

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartState>({ items: [], total: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem("nexora_cart");
      if (data) setCart(JSON.parse(data));
    }
  }, []);

  // Save cart to localStorage when cart changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("nexora_cart", JSON.stringify(cart));
    }
  }, [cart]);

  // Calculate total whenever items change
  useEffect(() => {
    const total = cart.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    setCart((prev) => ({ ...prev, total }));
  }, [cart.items]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const idx = prev.items.findIndex((i) => i.productId === item.productId);
      let items;
      if (idx > -1) {
        items = prev.items.map((i) =>
          i.productId === item.productId ? { ...i, qty: i.qty + item.qty } : i
        );
      } else {
        items = [...prev.items, item];
      }
      return { ...prev, items };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.productId !== productId),
    }));
  };

  const changeQty = (productId: string, qty: number) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.productId === productId ? { ...item, qty } : item
      ),
    }));
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, changeQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
