import React, { useState } from "react";
import type { Product } from "../context/CartContext";
import useCart from "../hooks/useCart";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAdd = () => {
    addToCart({ ...product, qty: 1 });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800); // Show for 1.8s
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center relative">
      <img
        src={product.image}
        alt={product.name}
        className="h-32 w-32 object-contain mb-2"
      />
      <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded mb-1">
        {product.tag}
      </span>
      <h3 className="font-bold text-md text-center mb-1">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2">
        {product.description?.slice(0, 65)}...
      </p>
      <span className="text-blue-600 font-semibold text-lg mb-1">
        ₹{product.price}
      </span>
      <button
        className="mt-2 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-700 transition cursor-pointer"
        onClick={handleAdd}
      >
        Add to Cart
      </button>

      {showToast && (
        <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded shadow-lg font-semibold animate-bounce z-10">
          Item added to your cart!
        </div>
      )}
    </div>
  );
};

export default ProductCard;
