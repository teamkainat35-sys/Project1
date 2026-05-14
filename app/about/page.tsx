// "use client";

// import React from "react";
// import Image from "next/image";
// import { Store, DollarSign, ShoppingBag, BadgeDollarSign, Truck, Headphones, ShieldCheck } from "lucide-react";

// const About = () => {
//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* Breadcrumb */}
//         <p className="text-sm text-gray-500 mb-10">
//           Home / <span className="text-black">About</span>
//         </p>

//         {/* ================= OUR STORY ================= */}
//         <div className="grid grid-cols-2 gap-10 items-center mb-20">

//           {/* LEFT TEXT */}
//           <div>
//             <h2 className="text-4xl font-semibold mb-6 text-black">
//               Our Story
//             </h2>

//             <p className="text-gray-600 text-sm leading-6 mb-4">
//               Launched in 2015, Exclusive is South Asia’s premier online shopping
//               marketplace with an active presence in Bangladesh. Supported by wide
//               range of tailored marketing, data and service solutions, Exclusive
//               has 10,500 sellers and 300 brands and serves 3 millions customers
//               across the region.
//             </p>

//             <p className="text-gray-600 text-sm leading-6">
//               Exclusive has more than 1 Million products to offer, growing at a very
//               fast. Exclusive offers a diverse assortment in categories ranging
//               from consumer.
//             </p>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="relative w-full h-[350px]">
//             <Image
//               src="/Side Image.png"
//               alt="About"
//               fill
//               className="object-cover rounded-md"
//             />
//           </div>
//         </div>

//         {/* ================= STATS ================= */}
//         <div className="grid grid-cols-4 gap-6 mb-20">

//           {[
//             {
//               icon: <Store size={20} />,
//               num: "10.5k",
//               text: "Sallers active our site",
//             },
//             {
//               icon: <DollarSign size={20} />,
//               num: "33k",
//               text: "Monthly Product Sale",
//               active: true,
//             },
//             {
//               icon: <ShoppingBag size={20} />,
//               num: "45.5k",
//               text: "Customer active in our site",
//             },
//             {
//               icon: <BadgeDollarSign size={20} />,
//               num: "25k",
//               text: "Annual gross sale in our site",
//             },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className={`p-6 rounded-md text-center border transition
//               ${
//                 item.active
//                   ? "bg-red-500 text-white border-red-500 shadow-md"
//                   : "bg-white text-black border-gray-200"
//               }`}
//             >
//               <div className="flex justify-center mb-3">
//                 <div
//                   className={`w-12 h-12 rounded-full flex items-center justify-center
//                   ${item.active ? "bg-white text-red-500" : "bg-gray-200"}`}
//                 >
//                   {item.icon}
//                 </div>
//               </div>

//               <h3 className="text-lg font-semibold">{item.num}</h3>
//               <p className="text-xs mt-1">{item.text}</p>
//             </div>
//           ))}
//         </div>

//         {/* ================= TEAM ================= */}
//         <div className="grid grid-cols-3 gap-8 mb-16">

//           {[
//             {
//               name: "Tom Cruise",
//               role: "Founder & Chairman",
//               img: "/team1.png",
//             },
//             {
//               name: "Emma Watson",
//               role: "Managing Director",
//               img: "/team2.png",
//             },
//             {
//               name: "Will Smith",
//               role: "Product Designer",
//               img: "/team3.png",
//             },
//           ].map((member, i) => (
//             <div key={i}>
//               <div className="bg-white p-6 rounded-md">
//                 <div className="relative w-full h-[220px] mb-4">
//                   <Image
//                     src={member.img}
//                     alt={member.name}
//                     fill
//                     className="object-contain"
//                   />
//                 </div>
//               </div>

//               <h3 className="mt-4 text-black font-semibold">
//                 {member.name}
//               </h3>
//               <p className="text-gray-500 text-sm mb-2">
//                 {member.role}
//               </p>

//               {/* Social icons */}
//               <div className="flex gap-3 text-gray-500 text-sm">
//                 <span>🐦</span>
//                 <span>📸</span>
//                 <span>💼</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Dots */}
//         <div className="flex justify-center gap-2 mb-20">
//           <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
//           <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
//           <span className="w-2 h-2 bg-red-500 rounded-full"></span>
//           <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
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

// export default About;



"use client";

import React from "react";
import Image from "next/image";
import {
  Store,
  DollarSign,
  ShoppingBag,
  BadgeDollarSign,
  Truck,
  Headphones,
  ShieldCheck,
} from "lucide-react";

const AboutPage = () => {
  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-10">
          Home / <span className="text-black">About</span>
        </p>

        {/* ================= OUR STORY ================= */}
        <div className="grid grid-cols-2 gap-10 items-center mb-20">

          {/* TEXT */}
          <div>
            <h2 className="text-4xl font-semibold mb-6 text-black">
              Our Story
            </h2>

            <p className="text-gray-600 text-sm leading-6 mb-4">
              Launched in 2015, Exclusive is South Asia’s premier online shopping
              marketplace with an active presence in Bangladesh...
            </p>

            <p className="text-gray-600 text-sm leading-6">
              Exclusive has more than 1 Million products to offer...
            </p>
          </div>

          {/* IMAGE WITH EFFECT */}
          <div className="relative w-full h-[350px] overflow-hidden rounded-md group">
            <Image
              src="/Side Image.png"
              alt="About"
              fill
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>
          </div>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-4 gap-6 mb-20">
          {[
            { icon: <Store size={20} />, num: "10.5k", text: "Sellers active" },
            {
              icon: <DollarSign size={20} />,
              num: "33k",
              text: "Monthly Product Sale",
              active: true,
            },
            {
              icon: <ShoppingBag size={20} />,
              num: "45.5k",
              text: "Customers active",
            },
            {
              icon: <BadgeDollarSign size={20} />,
              num: "25k",
              text: "Annual sales",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-md text-center border transition duration-300 hover:scale-105 hover:shadow-lg
              ${
                item.active
                  ? "bg-red-500 text-white border-red-500"
                  : "bg-white text-black border-gray-200"
              }`}
            >
              <div className="flex justify-center mb-3">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center
                  ${item.active ? "bg-white text-red-500" : "bg-gray-200"}`}
                >
                  {item.icon}
                </div>
              </div>

              <h3 className="text-lg font-semibold">{item.num}</h3>
              <p className="text-xs mt-1">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ================= TEAM ================= */}
        <div className="grid grid-cols-3 gap-8 mb-16">
          {[
            {
              name: "Tom Cruise",
              role: "Founder & Chairman",
              img: "/men1.png",
            },
            {
              name: "Emma Watson",
              role: "Managing Director",
              img: "/women1.png",
            },
            {
              name: "Will Smith",
              role: "Product Designer",
              img: "/men2.png",
            },
          ].map((member, i) => (
            <div
              key={i}
              className="group transition duration-300 hover:-translate-y-2"
            >
              <div className="bg-white p-6 rounded-md overflow-hidden">
                <div className="relative w-full h-[220px] overflow-hidden">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-contain grayscale group-hover:grayscale-0 transition duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className="mt-4 text-black font-semibold">
                {member.name}
              </h3>
              <p className="text-gray-500 text-sm mb-2">
                {member.role}
              </p>

              <div className="flex gap-3 text-gray-500 text-sm">
                <span>🐦</span>
                <span>📸</span>
                <span>💼</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-20">
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
        </div>

        {/* ================= SERVICES ================= */}
        <div className="grid grid-cols-3 gap-10 text-center">
          {[Truck, Headphones, ShieldCheck].map((Icon, i) => (
            <div
              key={i}
              className="flex flex-col items-center transition hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                  <Icon size={20} />
                </div>
              </div>

              <h4 className="font-semibold text-sm text-black mb-1">
                {i === 0
                  ? "FREE AND FAST DELIVERY"
                  : i === 1
                  ? "24/7 CUSTOMER SERVICE"
                  : "MONEY BACK GUARANTEE"}
              </h4>

              <p className="text-xs text-gray-500">
                {i === 0
                  ? "Free delivery for all orders over $140"
                  : i === 1
                  ? "Friendly 24/7 customer support"
                  : "We return money within 30 days"}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutPage;