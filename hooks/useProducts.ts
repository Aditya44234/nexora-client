import React, { useState, useEffect } from 'react'

import { fetchProducts } from '@/utils/api'

import { Product } from '@/context/CartContext'



export default function useProducts() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>("");


    useEffect(() => {
        fetchProducts()
            .then(setProducts)
            .catch((err) => setError("cannot load products"))
            .finally(() => setLoading(false))

    }, []);


    return { products, loading, error };
}

