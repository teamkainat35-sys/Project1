


"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Heart, Eye } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: 1,
    title: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    discount: "-40%",
    image: "/gamepad.png",
    rating: 88,
  },
  {
    id: 2,
    title: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: "-35%",
    image: "/keyboard.png",
    rating: 75,
  },
  {
    id: 3,
    title: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: "-30%",
    image: "/monitor.png",
    rating: 99,
  },
  {
    id: 4,
    title: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    discount: "-25%",
    image: "/chair.png",
    rating: 99,
  },
];

export default function FlashSec() {
  const [popup, setPopup] = useState<{ show: boolean; title: string }>({
    show: false,
    title: "",
  });

  const [wishlist, setWishlist] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  // ✅ Wait for client mount to read localStorage
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("wishlist");
    if (stored) {
      setWishlist(JSON.parse(stored));
    }
  }, []);

  // ✅ ADD TO CART
  const handleAddToCart = (product: any) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const exists = existingCart.find((p: any) => p.id === product.id);

    let updatedCart;

    if (exists) {
      updatedCart = existingCart.map((p: any) =>
        p.id === product.id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setPopup({ show: true, title: product.title });
    setTimeout(() => setPopup({ show: false, title: "" }), 2500);
  };

  // ✅ TOGGLE WISHLIST
  const toggleWishlist = (product: any) => {
    const exists = wishlist.some((item) => item.id === product.id);

    let updated;

    if (exists) {
      updated = wishlist.filter((item) => item.id !== product.id);
    } else {
      updated = [
        ...wishlist,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        },
      ];
    }

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));

    // ✅ Dispatch event so wishlist page syncs instantly
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  const isInWishlist = (id: number) => wishlist.some((item) => item.id === id);

  if (!mounted) return null;

  return (
    <section className="w-full bg-[#F5F5F5] py-10 text-black">
      <div className="max-w-[1200px] mx-auto px-4">

        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between mb-8">

          {/* LEFT */}
          <div>
            <p className="text-red-500 text-sm mb-2 flex items-center gap-2">
              <span className="w-4 h-4 bg-red-500 inline-block rounded-sm"></span>
              Today's
            </p>
            <h2 className="text-2xl font-semibold">Flash Sales</h2>
          </div>

          {/* TIMER */}
          <div className="flex items-center gap-6 text-center">
            {[
              { label: "Days",    value: "03" },
              { label: "Hours",   value: "23" },
              { label: "Minutes", value: "19" },
              { label: "Seconds", value: "56" },
            ].map((item, i) => (
              <div key={i}>
                <p className="text-xs text-gray-500">{item.label}</p>
                <h3 className="text-xl font-bold">{item.value}</h3>
              </div>
            ))}
          </div>

          {/* ARROWS */}
          {/* <div className="flex gap-3">
            <button className="w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-gray-600 hover:bg-gray-100 text-lg">
              ‹
            </button>
            <button className="w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-gray-600 hover:bg-gray-100 text-lg">
              ›
            </button>
          </div> */}
        </div>

        {/* ===== PRODUCT CARDS ===== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded relative group shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* DISCOUNT BADGE */}
              <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded z-10">
                {item.discount}
              </span>

              {/* ICONS */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                <button
                  onClick={() => toggleWishlist(item)}
                  className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition"
                >
                  <Heart
                    size={14}
                    className={
                      isInWishlist(item.id)
                        ? "text-red-500 fill-red-500"
                        : "text-gray-600"
                    }
                  />
                </button>
                <button className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition">
                  <Eye size={14} className="text-gray-600" />
                </button>
              </div>

              {/* IMAGE */}
              <div className="w-full h-[150px] relative mb-10">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* ADD TO CART */}
              <button
                onClick={() => handleAddToCart(item)}
                className="absolute bottom-0 left-0 w-full bg-black text-white text-sm py-2 opacity-0 group-hover:opacity-100 transition rounded-b"
              >
                Add To Cart
              </button>

              {/* TITLE */}
              <h3 className="text-sm font-medium mb-1">{item.title}</h3>

              {/* PRICE */}
              <div className="flex gap-2 items-center mb-1">
                <span className="text-red-500 font-semibold">${item.price}</span>
                <span className="text-gray-400 line-through text-sm">${item.oldPrice}</span>
              </div>

              {/* RATING */}
              <div className="text-yellow-400 text-sm">
                ★★★★★{" "}
                <span className="text-gray-500 text-xs">({item.rating})</span>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL */}
        <div className="flex justify-center mt-10">
     
            <Link
            href={"/product"}
              className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition"
            >
              View All Products
            </Link>
        </div>

      </div>

      {/* ===== CART POPUP ===== */}
      {popup.show && (
        <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-lg px-6 py-4 flex items-center gap-4 border border-gray-100">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Added to Cart!</p>
            <p className="text-xs text-gray-500 mt-0.5 max-w-[200px] truncate">{popup.title}</p>
          </div>
          <button
            onClick={() => setPopup({ show: false, title: "" })}
            className="ml-2 text-gray-400 hover:text-gray-600 text-lg leading-none"
          >
            ✕
          </button>
        </div>
      )}

    </section>
  );
}


