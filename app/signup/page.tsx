"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const Signup = () => {
  const router = useRouter();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError]       = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // ✅ Step 1: Create account in MongoDB
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      // ✅ Step 2: Auto login after signup
      const loginResult = await signIn("credentials", {
        email:    form.email,
        password: form.password,
        redirect: false,
      });

      if (loginResult?.error) {
        setError("Account created! Please log in.");
        router.push("/login");
        return;
      }

      router.push("/");

    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-[1200px] grid md:grid-cols-2 items-center">

        {/* LEFT IMAGE */}
        <div className="relative w-full h-[600px]">
          <Image
            src="/sideimg.webp"
            alt="Signup Image"
            fill
            className="object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="flex flex-col justify-center px-16">
          <h2 className="text-[32px] font-semibold mb-2 text-black">
            Create an account
          </h2>
          <p className="text-gray-500 mb-8 text-sm">Enter your details below</p>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Name"
            className="border-b border-gray-300 py-3 mb-6 outline-none focus:border-black text-sm text-black"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            className="border-b border-gray-300 py-3 mb-6 outline-none focus:border-black text-sm text-black"
          />
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            placeholder="Password"
            className="border-b border-gray-300 py-3 mb-4 outline-none focus:border-black text-sm text-black"
          />

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <button
            onClick={handleSignup}
            disabled={isLoading}
            className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white py-3 rounded mb-4 text-sm"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>

          <button
            onClick={handleGoogleSignup}
            className="border border-gray-300 py-3 rounded flex items-center justify-center gap-2 text-sm hover:bg-gray-50 text-black"
          >
            <img src="/Icon-Google.png" alt="Google" className="w-4 h-4" />
            Sign up with Google
          </button>

          <p className="text-gray-500 text-sm text-center mt-6">
            Already have an account?{" "}
            <span
              onClick={() => router.push("/login")}
              className="text-black cursor-pointer hover:underline"
            >
              Log in
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signup;