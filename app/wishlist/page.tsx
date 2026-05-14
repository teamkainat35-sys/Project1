


"use client";

import Image from "next/image";
import { Trash2, ShoppingCart, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WishlistPage() {
  const router = useRouter();
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);
  const [cartPopup, setCartPopup] = useState<{ show: boolean; title: string }>({
    show: false,
    title: "",
  });

  // ✅ Load on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("wishlist");
    if (stored) {
      setWishlistItems(JSON.parse(stored));
    }
  }, []);

  // ✅ Sync when FlashSec updates wishlist (same tab)
  useEffect(() => {
    const handleWishlistUpdate = () => {
      const stored = localStorage.getItem("wishlist");
      if (stored) {
        setWishlistItems(JSON.parse(stored));
      }
    };

    window.addEventListener("wishlist-updated", handleWishlistUpdate);
    return () => window.removeEventListener("wishlist-updated", handleWishlistUpdate);
  }, []);

  // ✅ Remove from wishlist
  const removeItem = (id: number) => {
    const updated = wishlistItems.filter((item) => item.id !== id);
    setWishlistItems(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  // ✅ Add single item to cart
  const handleAddToCart = (item: any) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = existingCart.find((p: any) => p.id === item.id);

    let updatedCart;
    if (exists) {
      updatedCart = existingCart.map((p: any) =>
        p.id === item.id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updatedCart = [
        ...existingCart,
        { id: item.id, title: item.title, price: item.price, image: item.image, qty: 1 },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartPopup({ show: true, title: item.title });
    setTimeout(() => setCartPopup({ show: false, title: "" }), 2500);
  };

  // ✅ Move all to cart
  const handleAddAllToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    let updatedCart = [...existingCart];

    wishlistItems.forEach((item) => {
      const exists = updatedCart.find((p: any) => p.id === item.id);
      if (exists) {
        updatedCart = updatedCart.map((p: any) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      } else {
        updatedCart.push({
          id: item.id,
          title: item.title,
          price: item.price,
          image: item.image,
          qty: 1,
        });
      }
    });

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartPopup({ show: true, title: "All wishlist items" });
    setTimeout(() => setCartPopup({ show: false, title: "" }), 2500);
  };

  if (!mounted) return null;

  return (
    <section className="w-full bg-white px-8 py-10 text-black min-h-screen">
      <div className="max-w-[1400px] mx-auto">

        {/* ===== HEADER ===== */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-lg font-medium flex items-center gap-2">
            <Heart size={20} className="text-red-500 fill-red-500" />
            Wishlist ({wishlistItems.length})
          </h2>

          {wishlistItems.length > 0 && (
            <button
              onClick={handleAddAllToCart}
              className="border border-black px-6 py-2 text-sm hover:bg-black hover:text-white transition rounded"
            >
              Move All To Cart
            </button>
          )}
        </div>

        {/* ===== EMPTY STATE ===== */}
        {wishlistItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Heart size={60} className="text-gray-300" />
            <p className="text-gray-500 text-lg">Your wishlist is empty</p>
            <button
              onClick={() => router.push("/")}
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 text-sm"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* ===== PRODUCT GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 p-4 rounded relative group"
            >
              {/* REMOVE */}
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-3 right-3 bg-white rounded-full p-1 shadow hover:bg-red-500 hover:text-white transition"
              >
                <Trash2 size={16} />
              </button>

              {/* IMAGE */}
              <div className="flex justify-center items-center h-[160px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={150}
                  height={150}
                  className="object-contain"
                />
              </div>

              {/* ADD TO CART */}
              <button
                onClick={() => handleAddToCart(item)}
                className="w-full bg-black text-white py-2 mt-3 flex items-center justify-center gap-2 text-sm hover:bg-gray-800 transition rounded"
              >
                <ShoppingCart size={16} />
                Add To Cart
              </button>

              {/* INFO */}
              <h3 className="text-sm mt-3 font-medium">{item.title}</h3>
              <span className="text-red-500 text-sm font-semibold">${item.price}</span>
            </div>
          ))}
        </div>

      </div>

      {/* ===== CART POPUP ===== */}
      {cartPopup.show && (
        <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-lg px-6 py-4 flex items-center gap-4 border border-gray-100">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Added to Cart!</p>
            <p className="text-xs text-gray-500 mt-0.5 max-w-[200px] truncate">{cartPopup.title}</p>
          </div>
          <button
            onClick={() => setCartPopup({ show: false, title: "" })}
            className="ml-2 text-gray-400 hover:text-gray-600 text-lg leading-none"
          >
            ✕
          </button>
        </div>
      )}

    </section>
  );
}