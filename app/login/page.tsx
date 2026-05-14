"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const Login: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData]           = useState({ email: "", password: "" });
  const [isLoading, setIsLoading]         = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [error, setError]                 = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email:    formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        setShowSuccessPopup(true);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <>
      <section className="w-full min-h-screen flex items-center justify-center bg-white px-6 text-black">
        <div className="max-w-[1200px] w-full grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <div className="w-full h-[500px] md:h-[700px] relative">
            <Image
              src="/sideimg.webp"
              alt="Login Visual"
              fill
              className="object-cover rounded-md"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="max-w-[500px] w-full mx-auto">
            <h2 className="text-[36px] font-semibold mb-2">
              Log in to Exclusive
            </h2>
            <p className="text-sm text-gray-500 mb-8">Enter your details below</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 outline-none py-2 text-sm focus:border-black"
                  required
                />
              </div>

              <div className="mb-6">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 outline-none py-2 text-sm focus:border-black"
                  required
                />
              </div>

              {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

              <div className="flex items-center justify-between mt-6">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-6 py-3 rounded-md text-lg font-medium transition"
                >
                  {isLoading ? "Logging in..." : "Log In"}
                </button>
                <span className="text-sm text-red-500 cursor-pointer hover:underline">
                  Forget Password?
                </span>
              </div>
            </form>

            {/* Google */}
            <button
              onClick={handleGoogleLogin}
              className="mt-6 w-full border border-gray-300 py-3 rounded-md flex items-center justify-center gap-2 text-sm hover:bg-gray-50 text-black"
            >
              <img src="/Icon-Google.png" alt="Google" className="w-4 h-4" />
              Continue with Google
            </button>

            <p className="text-sm text-gray-500 text-center mt-6">
              Don't have an account?{" "}
              <span
                className="text-black font-medium cursor-pointer hover:underline"
                onClick={() => router.push("/signup")}
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* SUCCESS POPUP */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-xl max-w-md w-full">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">👋 Welcome Back!</h3>
              <p className="text-gray-600 text-center mb-4">
                You're logged in! Where would you like to go?
              </p>
              <div className="flex flex-col gap-3 w-full">
                <button onClick={() => router.push("/cart")}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md font-medium">
                  🛒 Go to Cart
                </button>
                <button onClick={() => router.push("/wishlist")}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md font-medium">
                  ❤️ Go to Wishlist
                </button>
                <button onClick={() => router.push("/")}
                  className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-md font-medium">
                  🏠 Go to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;