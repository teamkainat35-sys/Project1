// "use client";

// import React from "react";
// import Image from "next/image";
// import {
//   Smartphone,
//   Monitor,
//   Watch,
//   Camera,
//   Headphones,
//   Gamepad2,
//   Heart,
//   Eye,
// } from "lucide-react";

// const Section1 = () => {
//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* ================= CATEGORIES ================= */}
//         <div className="mb-12">
//           <div className="flex items-center gap-2 mb-4">
//             <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//             <p className="text-red-500 text-sm font-medium">Categories</p>
//           </div>

//           <h2 className="text-2xl font-semibold mb-8 text-black">
//             Browse By Category
//           </h2>

//           {/* Category Cards */}
//           <div className="flex gap-6 flex-wrap">

//             {[
//               { icon: <Smartphone size={28} />, name: "Phones" },
//               { icon: <Monitor size={28} />, name: "Computers" },
//               { icon: <Watch size={28} />, name: "SmartWatch" },
//               { icon: <Camera size={28} />, name: "Camera", active: true },
//               { icon: <Headphones size={28} />, name: "HeadPhones" },
//               { icon: <Gamepad2 size={28} />, name: "Gaming" },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className={`w-[140px] h-[120px] flex flex-col items-center justify-center rounded-md border 
//                 ${
//                   item.active
//                     ? "bg-red-500 text-white border-red-500"
//                     : "bg-white text-black border-gray-200"
//                 }`}
//               >
//                 <div className="mb-2">{item.icon}</div>
//                 <p className="text-sm">{item.name}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="border-t border-gray-300 my-10"></div>

//         {/* ================= BEST SELLING ================= */}
//         <div>
//           <div className="flex items-center justify-between mb-8">
            
//             <div>
//               <div className="flex items-center gap-2 mb-2">
//                 <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//                 <p className="text-red-500 text-sm font-medium">
//                   This Month
//                 </p>
//               </div>

//               <h2 className="text-2xl font-semibold text-black">
//                 Best Selling Products
//               </h2>
//             </div>

//             <button className="bg-red-500 text-white px-6 py-2 rounded text-sm hover:bg-red-600">
//               View All
//             </button>
//           </div>

//           {/* Products */}
//           <div className="grid grid-cols-4 gap-6 text-black">

//             {[
//               {
//                 title: "The north coat",
//                 price: "$260",
//                 old: "$360",
//                 img: "/coat.png",
//               },
//               {
//                 title: "Gucci duffle bag",
//                 price: "$960",
//                 old: "$1160",
//                 img: "/bag.png",
//               },
//               {
//                 title: "RGB liquid CPU Cooler",
//                 price: "$160",
//                 old: "$170",
//                 img: "/music.png",
//               },
//               {
//                 title: "Small BookSelf",
//                 price: "$360",
//                 old: "",
//                 img: "/shelf.png",
//               },
//             ].map((item, i) => (
//               <div key={i} className="bg-white p-4 rounded-md relative">

//                 {/* Icons */}
//                 <div className="absolute top-3 right-3 flex flex-col gap-2">
//                   <Heart size={18} className="cursor-pointer" />
//                   <Eye size={18} className="cursor-pointer" />
//                 </div>

//                 {/* Image */}
//                 <div className="relative h-[150px] mb-4">
//                   <Image
//                     src={item.img}
//                     alt={item.title}
//                     fill
//                     className="object-contain"
//                   />
//                 </div>

//                 {/* Title */}
//                 <p className="text-sm mb-1">{item.title}</p>

//                 {/* Price */}
//                 <div className="flex gap-2 items-center mb-2">
//                   <span className="text-red-500 font-semibold">
//                     {item.price}
//                   </span>
//                   {item.old && (
//                     <span className="text-gray-400 line-through text-sm">
//                       {item.old}
//                     </span>
//                   )}
//                 </div>

//                 {/* Rating */}
//                 <div className="text-yellow-400 text-sm">
//                   ★★★★★ <span className="text-gray-500 text-xs">(65)</span>
//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Section1;



// "use client";

// import React, { useState } from "react";
// import Image from "next/image";

// const categories = [
//   { name: "Phones", img: "/categories/phone.png" },
//   { name: "Computers", img: "/categories/computer.png" },
//   { name: "SmartWatch", img: "/categories/watch.png" },
//   { name: "Camera", img: "/categories/camera.png" },
//   { name: "HeadPhones", img: "/categories/headphone.png" },
//   { name: "Gaming", img: "/categories/gaming.png" },
// ];

// const Section1 = () => {
//   const [activeIndex, setActiveIndex] = useState<number | null>(3); // default Camera active

//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* ================= CATEGORIES ================= */}
//         <div className="mb-12">
//           <div className="flex items-center gap-2 mb-4">
//             <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
//             <p className="text-red-500 text-sm font-medium">Categories</p>
//           </div>

//           <h2 className="text-2xl font-semibold mb-8 text-black">
//             Browse By Category
//           </h2>

//           {/* Category Cards */}
//           <div className="flex gap-6 flex-wrap">
//             {categories.map((item, i) => {
//               const isActive = activeIndex === i;

//               return (
//                 <div
//                   key={i}
//                   onClick={() => setActiveIndex(i)}
//                   className={`w-[140px] h-[120px] flex flex-col items-center justify-center rounded-md border cursor-pointer transition-all duration-300
                  
//                   ${
//                     isActive
//                       ? "bg-red-500 text-white border-red-500 scale-105 shadow-lg"
//                       : "bg-white text-black border-gray-200 hover:border-red-400 hover:shadow-md"
//                   }`}
//                 >
//                   {/* Image */}
//                   <div className="relative w-10 h-10 mb-2">
//                     <Image
//                       src={item.img}
//                       alt={item.name}
//                       fill
//                       className={`object-contain ${
//                         isActive ? "brightness-0 invert" : ""
//                       }`}
//                     />
//                   </div>

//                   {/* Name */}
//                   <p className="text-sm">{item.name}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="border-t border-gray-300 my-10"></div>

//       </div>
//     </section>
//   );
// };

// export default Section1;



"use client";

import React, { useState } from "react";
import Image from "next/image";

const categories = [
  { name: "Phones", img: "/CellPhone.png" },
  { name: "Computers", img: "/Computer.png" },
  { name: "SmartWatch", img: "/Smartwatch.png" },
  { name: "Camera", img: "/Camera.png" },
  { name: "HeadPhones", img: "/Headphone.png" },
  { name: "Gaming", img: "/Gamepad1.png" },
];

const Section1 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(3); // default Camera active

  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6">
        <div className="border-t border-gray-300 my-10 max-w-[60%] m-auto"></div>

      <div className="max-w-[1200px] mx-auto">

        {/* ================= CATEGORIES ================= */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-6 bg-red-500 rounded-sm"></span>
            <p className="text-red-500 text-sm font-medium">Categories</p>
          </div>

          <h2 className="text-2xl font-semibold mb-8 text-black">
            Browse By Category
          </h2>

          {/* Category Cards */}
          <div className="flex gap-6 flex-wrap">
            {categories.map((item, i) => {
              const isActive = activeIndex === i;

              return (
                <div
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-[140px] h-[120px] flex flex-col items-center justify-center rounded-md border cursor-pointer transition-all duration-300
                  
                  ${
                    isActive
                      ? "bg-red-500 text-white border-red-500 scale-105 shadow-lg"
                      : "bg-white text-black border-gray-200 hover:border-red-400 hover:shadow-md"
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-10 h-10 mb-2">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className={`object-contain ${
                        isActive ? "brightness-0 invert" : ""
                      }`}
                    />
                  </div>

                  {/* Name */}
                  <p className="text-sm">{item.name}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 my-10"></div>

      </div>
    </section>
  );
};

export default Section1;