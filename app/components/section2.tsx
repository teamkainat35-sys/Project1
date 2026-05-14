



// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import { Heart, Eye } from "lucide-react";
// import Link from "next/link"; // ✅ ADDED

// const products = [
//   { id: 101, title: "The north coat",      price: 260,  old: 360,  img: "/coat.png"  },
//   { id: 102, title: "Gucci duffle bag",    price: 960,  old: 1160, img: "/bag.png"   },
//   { id: 103, title: "RGB liquid CPU Cooler", price: 160, old: 170, img: "/music.png" },
//   { id: 104, title: "Small BookSelf",      price: 360,  old: 0,    img: "/shelf.png" },
// ];

// const Section2 = () => {
//   const [popup, setPopup] = useState<{ show: boolean; title: string }>({ show: false, title: "" });
//   const [wishlist, setWishlist] = useState<any[]>([]);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//     const stored = localStorage.getItem("wishlist");
//     if (stored) setWishlist(JSON.parse(stored));
//   }, []);

//   // ✅ ADD TO CART
//   const handleAddToCart = (product: any) => {
//     const existing = JSON.parse(localStorage.getItem("cart") || "[]");
//     const exists = existing.find((p: any) => p.id === product.id);

//     let updatedCart;
//     if (exists) {
//       updatedCart = existing.map((p: any) =>
//         p.id === product.id ? { ...p, qty: p.qty + 1 } : p
//       );
//     } else {
//       updatedCart = [
//         ...existing,
//         { id: product.id, title: product.title, price: product.price, image: product.img, qty: 1 },
//       ];
//     }

//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//     setPopup({ show: true, title: product.title });
//     setTimeout(() => setPopup({ show: false, title: "" }), 2500);
//   };

//   // ✅ TOGGLE WISHLIST
//   const toggleWishlist = (product: any) => {
//     const exists = wishlist.some((item) => item.id === product.id);

//     let updated;
//     if (exists) {
//       updated = wishlist.filter((item) => item.id !== product.id);
//     } else {
//       updated = [
//         ...wishlist,
//         { id: product.id, title: product.title, price: product.price, image: product.img },
//       ];
//     }

//     setWishlist(updated);
//     localStorage.setItem("wishlist", JSON.stringify(updated));
//     window.dispatchEvent(new Event("wishlist-updated"));
//   };

//   const isInWishlist = (id: number) => wishlist.some((item) => item.id === id);

//   if (!mounted) return null;

//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* ===== BEST SELLING ===== */}
//         <div className="mb-16">
//           <div className="flex items-center justify-between mb-8">
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//                 <p className="text-red-500 text-sm font-medium">This Month</p>
//               </div>
//               <h2 className="text-2xl font-semibold text-black">Best Selling Products</h2>
//             </div>

//             {/* ✅ UPDATED BUTTON */}
//             <Link href="/productpage">
//               <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600 transition">
//                 View All
//               </button>
//             </Link>

//           </div>

//           {/* PRODUCTS */}
//           <div className="grid grid-cols-4 gap-6 text-black">
//             {products.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white p-4 rounded-md relative group hover:shadow-lg transition"
//               >
//                 {/* ICONS */}
//                 <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
//                   <button
//                     onClick={() => toggleWishlist(item)}
//                     className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition"
//                   >
//                     <Heart
//                       size={14}
//                       className={
//                         isInWishlist(item.id)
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
//                 <div className="relative h-[150px] mb-4">
//                   <Image src={item.img} alt={item.title} fill className="object-contain" />
//                 </div>

//                 {/* TITLE */}
//                 <p className="text-sm mb-1">{item.title}</p>

//                 {/* PRICE */}
//                 <div className="flex gap-2 items-center mb-2">
//                   <span className="text-red-500 font-semibold">${item.price}</span>
//                   {item.old > 0 && (
//                     <span className="text-gray-400 line-through text-sm">${item.old}</span>
//                   )}
//                 </div>

//                 {/* RATING */}
//                 <div className="text-yellow-400 text-sm mb-2">
//                   ★★★★★ <span className="text-gray-500 text-xs">(65)</span>
//                 </div>

//                 {/* ADD TO CART */}
//                 <button
//                   onClick={() => handleAddToCart(item)}
//                   className="w-full bg-black text-white py-2 text-sm hover:bg-gray-800 transition rounded"
//                 >
//                   Add To Cart
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* ===== BANNER ===== */}
//         <div className="bg-black rounded-md px-10 py-12 flex items-center justify-between overflow-hidden">
//           <div className="text-white max-w-[400px]">
//             <p className="text-green-400 text-sm mb-3">Categories</p>
//             <h2 className="text-3xl font-semibold leading-snug mb-6">
//               Enhance Your <br /> Music Experience
//             </h2>

//             <div className="flex gap-4 mb-6">
//               {[
//                 { num: "23", label: "Hours" },
//                 { num: "05", label: "Days" },
//                 { num: "59", label: "Minutes" },
//                 { num: "35", label: "Seconds" },
//               ].map((t, i) => (
//                 <div
//                   key={i}
//                   className="bg-white text-black w-14 h-14 rounded-full flex flex-col items-center justify-center text-xs font-medium"
//                 >
//                   <span className="text-sm font-semibold">{t.num}</span>
//                   {t.label}
//                 </div>
//               ))}
//             </div>

//             <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded text-sm transition">
//               Buy Now!
//             </button>
//           </div>

//           <div className="relative w-[600px] h-[390px]">
//             <Image src="/speaker.png" alt="Speaker" fill className="object-contain" />
//           </div>
//         </div>

//       </div>

//       {/* ===== POPUP ===== */}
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

// export default Section2;


"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Heart, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const products = [
  { id: 101, title: "The north coat", price: 260, old: 360, img: "/coat.png" },
  { id: 102, title: "Gucci duffle bag", price: 960, old: 1160, img: "/bag.png" },
  { id: 103, title: "RGB liquid CPU Cooler", price: 160, old: 170, img: "/music.png" },
  { id: 104, title: "Small BookSelf", price: 360, old: 0, img: "/shelf.png" },
];

const Section2 = () => {
  const [popup, setPopup] = useState<{ show: boolean; title: string }>({
    show: false,
    title: "",
  });
  const router = useRouter()

  const [wishlist, setWishlist] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("wishlist");
    if (stored) setWishlist(JSON.parse(stored));
  }, []);

  // ADD TO CART
  const handleAddToCart = (product: any) => {
    const existing = JSON.parse(localStorage.getItem("cart") || "[]");
    const exists = existing.find((p: any) => p.id === product.id);

    let updatedCart;

    if (exists) {
      updatedCart = existing.map((p: any) =>
        p.id === product.id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updatedCart = [
        ...existing,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.img,
          qty: 1,
        },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    setPopup({ show: true, title: product.title });
    setTimeout(() => setPopup({ show: false, title: "" }), 2500);
  };

  // WISHLIST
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
          image: product.img,
        },
      ];
    }

    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  const isInWishlist = (id: number) =>
    wishlist.some((item) => item.id === id);

  if (!mounted) return null;

  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
              <p className="text-red-500 text-sm font-medium">This Month</p>
            </div>
            <h2 className="text-2xl font-semibold text-black">
              Best Selling Products
            </h2>
          </div>

          {/* ✅ FIXED NAVIGATION BUTTON */}
          
            {/* <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600 transition">
              View All Products
            </button> */}

            <Link
            href={"/product"}
              className="bg-red-500 text-white px-8 py-3 rounded hover:bg-red-600 transition"
            >
              View All Products
            </Link>
        
        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-4 gap-6 text-black">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-md relative group hover:shadow-lg transition"
            >
              {/* ICONS */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                <button
                  onClick={() => toggleWishlist(item)}
                  className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center"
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

                <button className="w-7 h-7 bg-white rounded-full shadow flex items-center justify-center">
                  <Eye size={14} className="text-gray-600" />
                </button>
              </div>

              {/* IMAGE */}
              <div className="relative h-[150px] mb-4">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* TITLE */}
              <p className="text-sm mb-1">{item.title}</p>

              {/* PRICE */}
              <div className="flex gap-2 items-center mb-2">
                <span className="text-red-500 font-semibold">
                  ${item.price}
                </span>
                {item.old > 0 && (
                  <span className="text-gray-400 line-through text-sm">
                    ${item.old}
                  </span>
                )}
              </div>

              {/* ADD TO CART */}
              <button
                onClick={() => handleAddToCart(item)}
                className="w-full bg-black text-white py-2 text-sm hover:bg-gray-800 transition rounded"
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* POPUP */}
      {popup.show && (
        <div className="fixed top-6 right-6 bg-white shadow-lg px-6 py-4 rounded">
          <p className="text-sm font-semibold text-black">Added to Cart</p>
          <p className="text-xs text-gray-500">{popup.title}</p>
        </div>
      )}
    </section>
  );
};

export default Section2;