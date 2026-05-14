



// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import { Heart, Eye } from "lucide-react";

// const Section3 = () => {
//   const [products, setProducts] = useState<any[]>([]);
//   const [popup, setPopup] = useState<{ show: boolean; title: string }>({
//     show: false,
//     title: "",
//   });
//   const [wishlist, setWishlist] = useState<any[]>([]);
//   const [mounted, setMounted] = useState(false);

//   // ✅ FETCH FROM DATABASE
//   useEffect(() => {
//     setMounted(true);

//     fetch("/api/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data));

//     const stored = localStorage.getItem("wishlist");
//     if (stored) setWishlist(JSON.parse(stored));
//   }, []);

//   // ✅ ADD TO CART
//   const handleAddToCart = (item: any) => {
//     const existing = JSON.parse(localStorage.getItem("cart") || "[]");

//     const exists = existing.find((p: any) => p.id === item._id);

//     let updatedCart;

//     if (exists) {
//       updatedCart = existing.map((p: any) =>
//         p.id === item._id ? { ...p, qty: p.qty + 1 } : p
//       );
//     } else {
//       updatedCart = [
//         ...existing,
//         {
//           id: item._id,
//           title: item.title,
//           price: item.price,
//           image: item.images?.[0],
//           qty: 1,
//         },
//       ];
//     }

//     localStorage.setItem("cart", JSON.stringify(updatedCart));

//     setPopup({ show: true, title: item.title });
//     setTimeout(() => setPopup({ show: false, title: "" }), 2500);
//   };

//   // ✅ WISHLIST
//   const toggleWishlist = (product: any) => {
//     const exists = wishlist.some((item) => item.id === product._id);

//     let updated;

//     if (exists) {
//       updated = wishlist.filter((item) => item.id !== product._id);
//     } else {
//       updated = [
//         ...wishlist,
//         {
//           id: product._id,
//           title: product.title,
//           price: product.price,
//           image: product.images?.[0],
//         },
//       ];
//     }

//     setWishlist(updated);
//     localStorage.setItem("wishlist", JSON.stringify(updated));
//     window.dispatchEvent(new Event("wishlist-updated"));
//   };

//   const isInWishlist = (id: string) =>
//     wishlist.some((item) => item.id === id);

//   if (!mounted) return null;

//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* HEADER */}
//         <div className="mb-10">
//           <div className="flex items-center gap-2 mb-3">
//             <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//             <p className="text-red-500 text-sm font-medium">Our Products</p>
//           </div>
//           <h2 className="text-3xl font-semibold text-black">
//             Explore Our Products
//           </h2>
//         </div>

//         {/* PRODUCTS */}
//         <div className="grid grid-cols-4 gap-8 text-black">
//           {products.map((item) => (
//             <div key={item._id} className="relative">
//               <div className="bg-white p-4 rounded-md relative group">

//                 {/* BADGE */}
//                 {item.discount && (
//                   <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded z-10">
//                     {item.discount}
//                   </span>
//                 )}

//                 {/* ICONS */}
//                 <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
//                   <button
//                     onClick={() => toggleWishlist(item)}
//                     className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition"
//                   >
//                     <Heart
//                       size={14}
//                       className={
//                         isInWishlist(item._id)
//                           ? "text-red-500 fill-red-500"
//                           : "text-gray-600"
//                       }
//                     />
//                   </button>

//                   <button className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition">
//                     <Eye size={14} className="text-gray-600" />
//                   </button>
//                 </div>

//                 {/* IMAGE */}
//                 <div className="relative h-[160px] mb-4">
//                   <Image
//                     src={item.images?.[0]}
//                     alt={item.title}
//                     fill
//                     className="object-contain"
//                   />
//                 </div>

//                 {/* ADD TO CART */}
//                 <button
//                   onClick={() => handleAddToCart(item)}
//                   className="w-full bg-black text-white py-2 text-sm hover:bg-gray-800 transition rounded"
//                 >
//                   Add To Cart
//                 </button>
//               </div>

//               {/* INFO */}
//               <div className="mt-3">
//                 <p className="text-sm mb-1">{item.title}</p>

//                 <div className="flex items-center gap-2 mb-1">
//                   <span className="text-red-500 font-semibold">
//                     ${item.price}
//                   </span>

//                   <span className="text-yellow-400 text-sm">
//                     {"★".repeat(Math.round(item.rating || 4))}
//                   </span>

//                   <span className="text-gray-500 text-xs">
//                     ({item.numReviews || 0})
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* BUTTON */}
//         <div className="flex justify-center mt-12">
//           <button className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition">
//             View All Products
//           </button>
//         </div>
//       </div>

//       {/* POPUP */}
//       {popup.show && (
//         <div className="fixed top-6 right-6 z-50 bg-white shadow-xl rounded-lg px-6 py-4 flex items-center gap-4 border">
//           <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
//             ✔
//           </div>

//           <div>
//             <p className="text-sm font-semibold">Added to Cart!</p>
//             <p className="text-xs text-gray-500">{popup.title}</p>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Section3;





"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Heart, Eye } from "lucide-react";
import { useRouter } from "next/navigation";

const Section3 = () => {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [popup, setPopup] = useState<{ show: boolean; title: string }>({
    show: false,
    title: "",
  });
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // ✅ Only fetch 8 products for homepage
    fetch("/api/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data));

    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  const handleAddToCart = (item: any) => {
    const existing = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = existing.find((p: any) => p.id === item._id);

    let updatedCart;
    if (exists) {
      updatedCart = existing.map((p: any) =>
        p.id === item._id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updatedCart = [
        ...existing,
        {
          id: item._id,
          title: item.title,
          price: item.price,
          image: item.images?.[0],
          qty: 1,
        },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setPopup({ show: true, title: item.title });
    setTimeout(() => setPopup({ show: false, title: "" }), 2500);
  };

  const toggleWishlist = (product: any) => {
    const exists = wishlist.some((item) => item.id === product._id);

    let updated;
    if (exists) {
      updated = wishlist.filter((item) => item.id !== product._id);
    } else {
      updated = [
        ...wishlist,
        {
          id: product._id,
          title: product.title,
          price: product.price,
          image: product.images?.[0],
        },
      ];
    }

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  const isInWishlist = (id: string) => wishlist.some((item) => item.id === id);

  if (!mounted) return null;

  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* HEADER */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
            <p className="text-red-500 text-sm font-medium">Our Products</p>
          </div>
          <h2 className="text-3xl font-semibold text-black">Explore Our Products</h2>
        </div>

        {/* PRODUCTS GRID - only 8 */}
        <div className="grid grid-cols-4 gap-8 text-black">
          {products.slice(0, 8).map((item) => (
            <div key={item._id} className="relative">
              <div className="bg-white p-4 rounded-md relative group">

                {/* BADGE */}
                {item.discount && (
                  <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded z-10">
                    {item.discount}
                  </span>
                )}

                {/* ICONS */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition"
                  >
                    <Heart
                      size={14}
                      className={
                        isInWishlist(item._id)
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
                <div className="relative h-[160px] mb-4">
                  <Image
                    src={item.images?.[0] || "/placeholder.png"}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* ADD TO CART */}
                <button
                  onClick={() => handleAddToCart(item)}
                  className="w-full bg-black text-white py-2 text-sm hover:bg-gray-800 transition rounded"
                >
                  Add To Cart
                </button>
              </div>

              {/* INFO */}
              <div className="mt-3">
                <p className="text-sm mb-1">{item.title}</p>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-red-500 font-semibold">${item.price}</span>
                  <span className="text-yellow-400 text-sm">
                    {"★".repeat(Math.round(item.rating || 4))}
                  </span>
                  <span className="text-gray-500 text-xs">({item.numReviews || 0})</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ VIEW ALL BUTTON → goes to /productpage */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => router.push("/product")}
            className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition"
          >
            View All Products
          </button>
        </div>

      </div>

      {/* POPUP */}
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
};

export default Section3;


