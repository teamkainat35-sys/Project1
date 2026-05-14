




// "use client";

// import React from "react";
// import Link from "next/link";
// import { Search, ChevronDown, User } from "lucide-react";
// import { useSession, signOut } from "next-auth/react";

// const Navbar: React.FC = () => {
//   const { data: session } = useSession();

//   return (
//     <div className="w-full font-sans text-black">

//       {/* TOP BAR */}
//       <div className="bg-black text-white text-sm py-2 px-4 flex justify-between items-center">
//         <p className="text-center w-full">
//           Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
//           <span className="underline cursor-pointer">Shop Now</span>
//         </p>

//         <div className="absolute right-4 flex items-center gap-1 cursor-pointer">
//           <span>English</span>
//           <ChevronDown size={16} />
//         </div>
//       </div>

//       {/* MAIN NAVBAR */}
//       <div className="bg-gray-100 px-8 py-4 flex items-center justify-between">

//         {/* Logo */}
//         <Link href="/">
//           <h1 className="text-xl font-semibold cursor-pointer">
//             Exclusive
//           </h1>
//         </Link>

//         {/* NAV LINKS */}
//         <ul className="hidden md:flex items-center gap-10 text-[18px]">

//           <li className="hover:text-red-500">
//             <Link href="/">Home</Link>
//           </li>

//           <li className="hover:text-red-500">
//             <Link href="/contact">Contact</Link>
//           </li>

//           <li className="hover:text-red-500">
//             <Link href="/about">About</Link>
//           </li>

//           {/* AUTH */}
//           {!session ? (
//             <li>
//               <Link href="/login" className="hover:text-gray-600">
//                 Login
//               </Link>
//             </li>
//           ) : (
//             <li>
//               <button
//                 onClick={() => signOut({ callbackUrl: "/" })}
//                 className="hover:text-red-500"
//               >
//                 Logout
//               </button>
//             </li>
//           )}
//         </ul>

//         {/* SEARCH + ICONS */}
//         <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[450px] justify-between">

//           <input
//             type="text"
//             placeholder="What are you looking for?"
//             className="outline-none text-sm flex-1 mr-3"
//           />

//           <div className="flex items-center gap-4 ">

//             {/* Search */}
//             <Search size={18} className="text-gray-500 cursor-pointer" />

//             {/* Wishlist */}
//             <Link href="/wishlist">
//               <img src="/vector.png" alt="wishlist" className="h-5 w-5 cursor-pointer" />
//             </Link>

//             {/* Cart */}
//             <Link href="/cart">
//               <img src="/wishlist.png" alt="cart" className="h-5 w-5 cursor-pointer" />
//             </Link>

//             {/* 👤 ACCOUNT ICON */}
//             <Link href="/account">
//               <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition">
//                 <User size={16} className="text-white" />
//               </div>
//             </Link>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Navbar;



"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, User, X } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

// ✅ All products combined from all sections
const allProducts = [
  { id: 1,   title: "HAVIT HV-G92 Gamepad",      price: 120,  img: "/gamepad.png",  href: "/productpage" },
  { id: 2,   title: "AK-900 Wired Keyboard",      price: 960,  img: "/keyboard.png", href: "/productpage" },
  { id: 3,   title: "IPS LCD Gaming Monitor",     price: 370,  img: "/monitor.png",  href: "/productpage" },
  { id: 4,   title: "S-Series Comfort Chair",     price: 375,  img: "/chair.png",    href: "/productpage" },
  { id: 101, title: "The north coat",             price: 260,  img: "/coat.png",     href: "/productpage" },
  { id: 102, title: "Gucci duffle bag",           price: 960,  img: "/bag.png",      href: "/productpage" },
  { id: 103, title: "RGB liquid CPU Cooler",      price: 160,  img: "/music.png",    href: "/productpage" },
  { id: 104, title: "Small BookSelf",             price: 360,  img: "/shelf.png",    href: "/productpage" },
  { id: 201, title: "Breed Dry Dog Food",         price: 100,  img: "/dog.png",      href: "/productpage" },
  { id: 202, title: "CANON EOS DSLR Camera",      price: 360,  img: "/camera2.png",  href: "/productpage" },
  { id: 203, title: "ASUS FHD Gaming Laptop",     price: 700,  img: "/laptop.png",   href: "/productpage" },
  { id: 204, title: "Curology Product Set",       price: 500,  img: "/keyboard.png", href: "/productpage" },
  { id: 205, title: "Kids Electric Car",          price: 960,  img: "/car.png",      href: "/productpage" },
  { id: 206, title: "Jr. Zoom Soccer Cleats",     price: 1160, img: "/shoes.png",    href: "/productpage" },
  { id: 207, title: "GP11 Shooter USB Gamepad",   price: 660,  img: "/gamepad.png",  href: "/productpage" },
  { id: 208, title: "Quilted Satin Jacket",       price: 660,  img: "/shirt.png",    href: "/productpage" },
];

const Navbar: React.FC = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  // ✅ Filter products based on search query
  const filtered = query.trim().length > 0
    ? allProducts.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (href: string) => {
    setQuery("");
    setShowResults(false);
    router.push(href);
  };

  const handleClear = () => {
    setQuery("");
    setShowResults(false);
  };

  return (
    <div className="w-full font-sans text-black">

      {/* TOP BAR */}
      <div className="bg-black text-white text-sm py-2 px-4 flex justify-between items-center">
        <p className="text-center w-full">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <span className="underline cursor-pointer">Shop Now</span>
        </p>
        <div className="absolute right-4 flex items-center gap-1 cursor-pointer">
          <span>English</span>
          <ChevronDown size={16} />
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="bg-gray-100 px-8 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/">
          <h1 className="text-xl font-semibold cursor-pointer">Exclusive</h1>
        </Link>

        {/* NAV LINKS */}
        <ul className="hidden md:flex items-center gap-10 text-[18px]">
          <li className="hover:text-red-500"><Link href="/">Home</Link></li>
          <li className="hover:text-red-500"><Link href="/contact">Contact</Link></li>
          <li className="hover:text-red-500"><Link href="/about">About</Link></li>
          {!session ? (
            <li>
              <Link href="/login" className="hover:text-gray-600">Login</Link>
            </li>
          ) : (
            <li>
              <button onClick={() => signOut({ callbackUrl: "/" })} className="hover:text-red-500">
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* SEARCH + ICONS */}
        <div className="flex items-center gap-4">

          {/* ✅ SEARCH BOX WITH DROPDOWN */}
          <div className="relative">
            <div className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm w-[300px]">
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 150)}
                placeholder="What are you looking for?"
                className="outline-none text-sm flex-1 mr-2"
              />
              {query ? (
                <X
                  size={16}
                  className="text-gray-400 cursor-pointer hover:text-black"
                  onClick={handleClear}
                />
              ) : (
                <Search size={16} className="text-gray-500" />
              )}
            </div>

            {/* ✅ DROPDOWN RESULTS */}
            {showResults && filtered.length > 0 && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-md mt-1 z-50 max-h-[300px] overflow-y-auto border border-gray-100">
                {filtered.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelect(product.href)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0"
                  >
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-10 h-10 object-contain"
                    />
                    <div>
                      <p className="text-sm font-medium text-black">{product.title}</p>
                      <p className="text-xs text-red-500">${product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ✅ NO RESULTS MESSAGE */}
            {showResults && query.trim().length > 0 && filtered.length === 0 && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-md mt-1 z-50 border border-gray-100">
                <div className="px-4 py-4 text-sm text-gray-500 text-center">
                  No products found for "<strong>{query}</strong>"
                </div>
              </div>
            )}
          </div>

          {/* ICONS */}
          <div className="flex items-center gap-4">

            {/* Wishlist */}
            <Link href="/wishlist">
              <img src="/vector.png" alt="wishlist" className="h-5 w-5 cursor-pointer" />
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <img src="/wishlist.png" alt="cart" className="h-5 w-5 cursor-pointer" />
            </Link>

            {/* Account */}
            <Link href="/account">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition">
                <User size={16} className="text-white" />
              </div>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;