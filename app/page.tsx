// app/page.tsx

"use client";
import React from "react";
import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/ProductGrid";
import AuthForm from "@/components/AuthForm";

export default function HomePage() {
  const { products, loading, error } = useProducts();
  console.log("Products array : ", products);

  return (
      <AuthForm/>
 
  );
}
