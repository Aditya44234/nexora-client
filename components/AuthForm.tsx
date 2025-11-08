import React, { useState } from "react";
import { useRouter } from "next/navigation";

const AuthForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Save user info locally or call user API here
    localStorage.setItem("nexora_user", JSON.stringify({ name, email }));
    router.push("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow"
    >
      <h2 className="mb-4 font-bold text-xl text-center">Sign In</h2>
      <input
        type="text"
        placeholder="Name"
        required
        className="border px-3 py-2 rounded w-full mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        required
        className="border px-3 py-2 rounded w-full mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="w-full bg-blue-600 text-white py-2 rounded font-semibold"
        type="submit"
      >
        Go to Dashboard
      </button>
    </form>
  );
};

export default AuthForm;
