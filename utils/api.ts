// utils/api.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

// --- Product API 
export async function fetchProducts() {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

// Cart API 
export async function addToCart(userId: string, item: any) {
    const res = await fetch(`${BASE_URL}/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...item }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    return res.json();
}

export async function getCart(userId: string) {
    const res = await fetch(`${BASE_URL}/cart?userId=${userId}`);
    if (!res.ok) throw new Error("Failed to fetch cart");
    return res.json();
}

export async function removeFromCart(userId: string, productId: string) {
    const res = await fetch(`${BASE_URL}/cart/${productId}?userId=${userId}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to remove product");
    return res.json();
}

export async function checkoutCart(userId: string) {
    const res = await fetch(`${BASE_URL}/cart/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });
    if (!res.ok) throw new Error("Checkout failed");
    return res.json();
}

// --- User API (optional for sign-in/signup) ---
export async function registerUser(data: any) {
    const res = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to register user");
    return res.json();
}

export async function getUser(userId: string) {
    const res = await fetch(`${BASE_URL}/users/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch user details");
    return res.json();
}
