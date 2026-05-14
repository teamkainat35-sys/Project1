// "use client";

// import Image from "next/image";
// import { ChevronRight } from "lucide-react";

// const categories = [
//   "Woman`s Fashion",
//   "Men`s Fashion",
//   "Electronics",
//   "Home & Lifestyle",
//   "Medicine",
//   "Sports & Outdoor",
//   "Baby`s & Toys",
//   "Groceries & Pets",
//   "Health & Beauty",
// ];

// export default function HeroSection() {
//   return (
//     <section className="w-full bg-[#F5F5F5] py-6 ">
//       <div className="max-w-[1200px] mx-auto flex gap-6">
        
//         {/* ================= LEFT CATEGORY ================= */}
//         <div className="w-[250px] bg-white p-4 border rounded">
//           <ul className="space-y-4 text-sm text-gray-700">
//             {categories.map((item, index) => (
//               <li
//                 key={index}
//                 className="flex justify-between items-center cursor-pointer hover:text-red-500"
//               >
//                 {item}
//                 <ChevronRight size={16} />
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* ================= HERO BANNER ================= */}
//         <div className="flex-1 bg-black text-white rounded relative overflow-hidden flex items-center px-10 py-12">
          
//           {/* LEFT CONTENT */}
//           <div className="z-10 max-w-[600px]">
//             <p className="text-sm mb-2 flex items-center gap-2">
//               <span className="text-2xl"></span> iPhone 14 Series
//             </p>

//             <h2 className="text-[36px] font-semibold leading-tight mb-4">
//               Up to 10% <br /> off Voucher
//             </h2>

//             <button className="flex items-center gap-2 text-sm underline">
//               Shop Now →
//             </button>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="absolute right-0 bottom-0 w-[400px] h-[300px]">
//             <Image
//               src="/perfume.png" 
//               alt="iPhone"
//               fill
//               className="object-contain"
//             />
//           </div>

//           {/* DOTS */}
//           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
//             <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
//             <span className="w-2 h-2 bg-red-500 rounded-full"></span>
//             <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
//             <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link"; // 1. Import Link for navigation
import { ChevronRight } from "lucide-react";

// 2. Update data to include the 'slug' which matches your folder names
const categories = [
  { name: "Woman`s Fashion", slug: "women" }, // Assuming your folder is 'women'
  { name: "Men`s Fashion", slug: "men" },
  { name: "Electronics", slug: "electronics" },
  { name: "Home & Lifestyle", slug: "home&lifestyle" },
  { name: "Medicine", slug: "medicines" },
  { name: "Sports & Outdoor", slug: "sports&outdoor" },
  { name: "Baby`s & Toys", slug: "baby&toys" },
  { name: "Groceries & Pets", slug: "Groceries & Pets" },
  { name: "Health & Beauty", slug: "Health & Beauty" },
];

export default function HeroSection() {
  return (
    <section className="w-full bg-[#F5F5F5] py-6 ">
      <div className="max-w-[1200px] mx-auto flex gap-6">
        
        {/* ================= LEFT CATEGORY ================= */}
        <div className="w-[250px] bg-white p-4 border rounded">
          <ul className="space-y-4 text-sm text-gray-700">
            {categories.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center cursor-pointer hover:text-red-500"
              >
                {/* 3. Wrap content in Link component */}
                <Link 
                  href={`/categories/${item.slug}`} 
                  className="flex w-full justify-between items-center"
                >
                  {item.name}
                  <ChevronRight size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= HERO BANNER ================= */}
        <div className="flex-1 bg-black text-white rounded relative overflow-hidden flex items-center px-10 py-12">
          
          {/* LEFT CONTENT */}
          <div className="z-10 max-w-[600px]">
            <p className="text-sm mb-2 flex items-center gap-2">
              <span className="text-2xl">📱</span> iPhone 14 Series
            </p>

            <h2 className="text-[36px] font-semibold leading-tight mb-4">
              Up to 10% <br /> off Voucher
            </h2>

            <button className="flex items-center gap-2 text-sm underline">
              Shop Now →
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="absolute right-0 bottom-0 w-[400px] h-[300px]">
             {/* Added a placeholder check for the image source */}
            <Image
              src="/perfume.png" 
              alt="iPhone"
              fill
              className="object-contain"
            />
          </div>

          {/* DOTS */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
          </div>

        </div>
      </div>
    </section>
  ); 
}