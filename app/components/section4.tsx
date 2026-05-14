// "use client";

// import React from "react";
// import Image from "next/image";
// import { Truck, Headphones, ShieldCheck } from "lucide-react";

// const Section4 = () => {
//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* ================= HEADER ================= */}
//         <div className="mb-10">
//           <div className="flex items-center gap-2 mb-3">
//             <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//             <p className="text-red-500 text-sm font-medium">Featured</p>
//           </div>

//           <h2 className="text-3xl font-semibold text-black">
//             New Arrival
//           </h2>
//         </div>

//         {/* ================= GRID ================= */}
//         <div className="grid grid-cols-2 gap-6 mb-16">

//           {/* LEFT BIG CARD */}
//           <div className="relative bg-black rounded-md overflow-hidden h-[420px]">
//             <Image
//               src="/playstation.png"
//               alt="PlayStation 5"
//               fill
//               className="object-contain"
//             />

//             <div className="absolute bottom-6 left-6 text-white">
//               <h3 className="text-xl font-semibold mb-2">
//                 PlayStation 5
//               </h3>
//               <p className="text-sm text-gray-300 mb-3">
//                 Black and White version of the PS5 coming out on sale.
//               </p>
//               <button className="text-sm underline">
//                 Shop Now
//               </button>
//             </div>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="flex flex-col gap-6">

//             {/* TOP RIGHT CARD */}
//             <div className="relative bg-black rounded-md overflow-hidden h-[200px]">
//               <Image
//                 src="/women.png"
//                 alt="Women Collection"
//                 fill
//                 className="object-cover opacity-80"
//               />

//               <div className="absolute bottom-6 left-6 text-white">
//                 <h3 className="text-lg font-semibold mb-1">
//                   Women’s Collections
//                 </h3>
//                 <p className="text-xs text-gray-300 mb-2 max-w-[220px]">
//                   Featured woman collections that give you another vibe.
//                 </p>
//                 <button className="text-sm underline">
//                   Shop Now
//                 </button>
//               </div>
//             </div>

//             {/* BOTTOM RIGHT GRID */}
//             <div className="grid grid-cols-2 gap-6">

//               {/* SPEAKERS */}
//               <div className="relative bg-black rounded-md overflow-hidden h-[200px]">
//                 <Image
//                   src="/speaker2.png"
//                   alt="Speakers"
//                   fill
//                   className="object-contain"
//                 />

//                 <div className="absolute bottom-4 left-4 text-white">
//                   <h3 className="text-sm font-semibold">
//                     Speakers
//                   </h3>
//                   <p className="text-xs text-gray-300">
//                     Amazon wireless speakers
//                   </p>
//                   <button className="text-xs underline mt-1">
//                     Shop Now
//                   </button>
//                 </div>
//               </div>

//               {/* PERFUME */}
//               <div className="relative bg-black rounded-md overflow-hidden h-[200px]">
//                 <Image
//                   src="/perfume.png"
//                   alt="Perfume"
//                   fill
//                   className="object-contain"
//                 />

//                 <div className="absolute bottom-4 left-4 text-white">
//                   <h3 className="text-sm font-semibold">
//                     Perfume
//                   </h3>
//                   <p className="text-xs text-gray-300">
//                     GUCCI INTENSE OUD EDP
//                   </p>
//                   <button className="text-xs underline mt-1">
//                     Shop Now
//                   </button>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* ================= SERVICES ================= */}
//         <div className="grid grid-cols-3 gap-10 text-center">

//           {/* DELIVERY */}
//           <div className="flex flex-col items-center">
//             <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
//               <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
//                 <Truck size={20} />
//               </div>
//             </div>
//             <h4 className="font-semibold text-sm text-black mb-1">
//               FREE AND FAST DELIVERY
//             </h4>
//             <p className="text-xs text-gray-500">
//               Free delivery for all orders over $140
//             </p>
//           </div>

//           {/* CUSTOMER SERVICE */}
//           <div className="flex flex-col items-center">
//             <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
//               <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
//                 <Headphones size={20} />
//               </div>
//             </div>
//             <h4 className="font-semibold text-sm text-black mb-1">
//               24/7 CUSTOMER SERVICE
//             </h4>
//             <p className="text-xs text-gray-500">
//               Friendly 24/7 customer support
//             </p>
//           </div>

//           {/* MONEY BACK */}
//           <div className="flex flex-col items-center">
//             <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
//               <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
//                 <ShieldCheck size={20} />
//               </div>
//             </div>
//             <h4 className="font-semibold text-sm text-black mb-1">
//               MONEY BACK GUARANTEE
//             </h4>
//             <p className="text-xs text-gray-500">
//               We return money within 30 days
//             </p>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default Section4;



"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Truck, Headphones, ShieldCheck, ArrowUp } from "lucide-react";

const Section4 = () => {
  const [showTop, setShowTop] = useState(false);

  // 🔥 show button on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true);
      } else {
        setShowTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔥 scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6 relative">
      <div className="max-w-[1200px] mx-auto">

        {/* ================= HEADER ================= */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
            <p className="text-red-500 text-sm font-medium">Featured</p>
          </div>

          <h2 className="text-3xl font-semibold text-black">
            New Arrival
          </h2>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-2 gap-6 mb-16">

          {/* LEFT BIG CARD */}
          <div className="relative bg-black rounded-md overflow-hidden h-[420px] group">
            <Image
              src="/playstation.png"
              alt="PlayStation 5"
              fill
              className="object-contain group-hover:scale-105 transition duration-500"
            />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-xl font-semibold mb-2">
                PlayStation 5
              </h3>
              <p className="text-sm text-gray-300 mb-3">
                Black and White version of the PS5 coming out on sale.
              </p>
              <button className="text-sm underline hover:text-gray-300">
                Shop Now
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-6">

            {/* TOP RIGHT */}
            <div className="relative bg-black rounded-md overflow-hidden h-[200px] group">
              <Image
                src="/women.png"
                alt="Women Collection"
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition duration-500"
              />

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-lg font-semibold mb-1">
                  Women’s Collections
                </h3>
                <p className="text-xs text-gray-300 mb-2 max-w-[220px]">
                  Featured woman collections that give you another vibe.
                </p>
                <button className="text-sm underline hover:text-gray-300">
                  Shop Now
                </button>
              </div>
            </div>

            {/* BOTTOM GRID */}
            <div className="grid grid-cols-2 gap-6">

              {/* SPEAKERS */}
              <div className="relative bg-black rounded-md overflow-hidden h-[200px] group">
                <Image
                  src="/speaker2.png"
                  alt="Speakers"
                  fill
                  className="object-contain group-hover:scale-110 transition duration-500"
                />

                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-sm font-semibold">Speakers</h3>
                  <p className="text-xs text-gray-300">
                    Amazon wireless speakers
                  </p>
                  <button className="text-xs underline mt-1 hover:text-gray-300">
                    Shop Now
                  </button>
                </div>
              </div>

              {/* PERFUME */}
              <div className="relative bg-black rounded-md overflow-hidden h-[200px] group">
                <Image
                  src="/perfume.png"
                  alt="Perfume"
                  fill
                  className="object-contain group-hover:scale-110 transition duration-500"
                />

                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-sm font-semibold">Perfume</h3>
                  <p className="text-xs text-gray-300">
                    GUCCI INTENSE OUD EDP
                  </p>
                  <button className="text-xs underline mt-1 hover:text-gray-300">
                    Shop Now
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        <div className="grid grid-cols-3 gap-10 text-center">

          {/* DELIVERY */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                <Truck size={20} />
              </div>
            </div>
            <h4 className="font-semibold text-sm text-black mb-1">
              FREE AND FAST DELIVERY
            </h4>
            <p className="text-xs text-gray-500">
              Free delivery for all orders over $140
            </p>
          </div>

          {/* CUSTOMER SERVICE */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                <Headphones size={20} />
              </div>
            </div>
            <h4 className="font-semibold text-sm text-black mb-1">
              24/7 CUSTOMER SERVICE
            </h4>
            <p className="text-xs text-gray-500">
              Friendly 24/7 customer support
            </p>
          </div>

          {/* MONEY BACK */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                <ShieldCheck size={20} />
              </div>
            </div>
            <h4 className="font-semibold text-sm text-black mb-1">
              MONEY BACK GUARANTEE
            </h4>
            <p className="text-xs text-gray-500">
              We return money within 30 days
            </p>
          </div>

        </div>
      </div>

      {/* 🔥 SCROLL TO TOP BUTTON */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-black shadow-lg rounded-full p-3 
                     hover:scale-110 hover:text-red-500 transition-all duration-300"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </section>
  );
};

export default Section4;