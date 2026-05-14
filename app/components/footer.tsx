// "use client";

// import React from "react";
// // import { Send, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
// import Image from "next/image";

// const Footer: React.FC = () => {
//   return (
//     <footer className="bg-black text-white pt-16 pb-6 px-8">
      
//       {/* ================= MAIN GRID ================= */}
//       <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        
//         {/* ===== Column 1 ===== */}
//         <div>
//           <h2 className="text-lg font-semibold mb-4">Exclusive</h2>
          
//           <h3 className="mb-2 font-medium">Subscribe</h3>
//           <p className="text-sm text-gray-400 mb-4">
//             Get 10% off your first order
//           </p>

//           {/* Email Input */}
//           <div className="flex items-center border border-gray-500 rounded px-3 py-2">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="bg-transparent outline-none text-sm w-full"
//             />
//             {/* <Send size={18} className="cursor-pointer" /> */}
//           </div>
//         </div>

//         {/* ===== Column 2 ===== */}
//         <div>
//           <h2 className="text-lg font-semibold mb-4">Support</h2>
//           <p className="text-sm text-gray-400 leading-6">
//             111 Bijoy sarani, Dhaka,
//             <br />
//             DH 1515, Bangladesh.
//           </p>
//           <p className="text-sm text-gray-400 mt-3">
//             exclusive@gmail.com
//           </p>
//           <p className="text-sm text-gray-400 mt-2">
//             +88015-88888-9999
//           </p>
//         </div>

//         {/* ===== Column 3 ===== */}
//         <div>
//           <h2 className="text-lg font-semibold mb-4">Account</h2>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li className="hover:text-white cursor-pointer">My Account</li>
//             <li className="hover:text-white cursor-pointer">Login / Register</li>
//             <li className="hover:text-white cursor-pointer">Cart</li>
//             <li className="hover:text-white cursor-pointer">Wishlist</li>
//             <li className="hover:text-white cursor-pointer">Shop</li>
//           </ul>
//         </div>

//         {/* ===== Column 4 ===== */}
//         <div>
//           <h2 className="text-lg font-semibold mb-4">Quick Link</h2>
//           <ul className="space-y-2 text-sm text-gray-400">
//             <li className="hover:text-white cursor-pointer">Privacy Policy</li>
//             <li className="hover:text-white cursor-pointer">Terms Of Use</li>
//             <li className="hover:text-white cursor-pointer">FAQ</li>
//             <li className="hover:text-white cursor-pointer">Contact</li>
//           </ul>
//         </div>

//         {/* ===== Column 5 ===== */}
//         <div>
//           <h2 className="text-lg font-semibold mb-4">Download App</h2>
//           <p className="text-xs text-gray-400 mb-3">
//             Save $3 with App New User Only
//           </p>

//           {/* QR + Store Buttons */}
//           <div className="flex gap-3">
            
//             {/* QR Code */}
//             <Image
//               src="/qrcode.png" // 👈 add your QR image in public folder
//               alt="QR Code"
//               width={80}
//               height={80}
//             />

//             {/* Store Buttons */}
//             <div className="flex flex-col gap-2">
//               <Image
//                 src="/GooglePlay.png" // 👈 add image
//                 alt="Google Play"
//                 width={120}
//                 height={40}
//               />
//               <Image
//                 src="/AppStore.png" // 👈 add image
//                 alt="App Store"
//                 width={120}
//                 height={40}
//               />
//             </div>
//           </div>

//           {/* Social Icons */}
//           <div className="flex gap-4 mt-5 text-gray-400">
//             {/* <Facebook size={18} className="cursor-pointer hover:text-white" />
//             <Twitter size={18} className="cursor-pointer hover:text-white" />
//             <Instagram size={18} className="cursor-pointer hover:text-white" />
//             <Linkedin size={18} className="cursor-pointer hover:text-white" /> */}
//           </div>
//         </div>
//       </div>

//       {/* ================= BOTTOM ================= */}
//       <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-500">
//         © Copyright Rimel 2022. All right reserved
//       </div>
//     </footer>
//   );
// };

// export default Footer;



"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-6 px-8">
      
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        
        {/* ===== Column 1 ===== */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Exclusive</h2>
          
          <h3 className="mb-2 font-medium">Subscribe</h3>
          <p className="text-sm text-gray-400 mb-4">
            Get 10% off your first order
          </p>

          <div className="flex items-center border border-gray-500 rounded px-3 py-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        {/* ===== Column 2 ===== */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Support</h2>
          <p className="text-sm text-gray-400 leading-6">
            111 Bijoy sarani, Dhaka,<br />
            DH 1515, Bangladesh.
          </p>
          <p className="text-sm text-gray-400 mt-3">
            exclusive@gmail.com
          </p>
          <p className="text-sm text-gray-400 mt-2">
            +88015-88888-9999
          </p>
        </div>

        {/* ===== Column 3 (FIXED) ===== */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Account</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            
            <li>
              <Link href="/account" className="hover:text-white">
                My Account
              </Link>
            </li>

            <li>
              <Link href="/signup" className="hover:text-white">
                Login / Register
              </Link>
            </li>

            <li>
              <Link href="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>

            <li>
              <Link href="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>

            <li>
              <Link href="/shop" className="hover:text-white">
                Shop
              </Link>
            </li>

          </ul>
        </div>

        {/* ===== Column 4 (FIXED) ===== */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Link</h2>
          <ul className="space-y-2 text-sm text-gray-400">

            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link href="/terms" className="hover:text-white">
                Terms Of Use
              </Link>
            </li>

            <li>
              <Link href="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* ===== Column 5 ===== */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Download App</h2>
          <p className="text-xs text-gray-400 mb-3">
            Save $3 with App New User Only
          </p>

          <div className="flex gap-3">
            <Image src="/qrcode.png" alt="QR Code" width={80} height={80} />

            <div className="flex flex-col gap-2">
              <Image src="/GooglePlay.png" alt="" width={120} height={40} />
              <Image src="/AppStore.png" alt="" width={120} height={40} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-500">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
};

export default Footer;