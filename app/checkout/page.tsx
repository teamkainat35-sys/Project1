// "use client";

// import React from "react";
// import Image from "next/image";

// const CheckoutPage = () => {
//   return (
//     <section className="w-full bg-[#F5F5F5] py-16 px-6">
//       <div className="max-w-[1200px] mx-auto">

//         {/* Breadcrumb */}
//         <p className="text-sm text-gray-500 mb-10">
//           Account / My Account / Product / View Cart /{" "}
//           <span className="text-black">CheckOut</span>
//         </p>

//         <div className="grid grid-cols-2 gap-16">

//           {/* ================= LEFT FORM ================= */}
//           <div>
//             <h2 className="text-2xl font-semibold mb-8 text-black">
//               Billing Details
//             </h2>

//             <div className="flex flex-col gap-4 text-black">

//               <input placeholder="First Name *" className="input" />
//               <input placeholder="Company Name" className="input" />
//               <input placeholder="Street Address *" className="input" />
//               <input placeholder="Apartment, floor, etc. (optional)" className="input" />
//               <input placeholder="Town/City *" className="input" />
//               <input placeholder="Phone Number *" className="input" />
//               <input placeholder="Email Address *" className="input" />

//               {/* Checkbox */}
//               <label className="flex items-center gap-2 text-sm mt-2 text-black">
//                 <input type="checkbox" defaultChecked className="accent-red-500" />
//                 Save this information for faster check-out next time
//               </label>

//             </div>
//           </div>

//           {/* ================= RIGHT SUMMARY ================= */}
//           <div>

//             {/* Products */}
//             <div className="space-y-4 mb-6 text-black">

//               <div className="flex items-center justify-between text-black">
//                 <div className="flex items-center gap-3">
//                   <Image src="/monitor.png" alt="" width={40} height={40} />
//                   <p>LCD Monitor</p>
//                 </div>
//                 <span>$650</span>
//               </div>

//               <div className="flex items-center justify-between text-black">
//                 <div className="flex items-center gap-3">
//                   <Image src="/gamepad.png" alt="" width={40} height={40} />
//                   <p>H1 Gamepad</p>
//                 </div>
//                 <span>$1100</span>
//               </div>

//             </div>

//             {/* Totals */}
//             <div className="border-t border-gray-300 pt-4 text-sm space-y-3">

//               <div className="flex justify-between text-black">
//                 <span>Subtotal:</span>
//                 <span>$1750</span>
//               </div>

//               <div className="flex justify-between text-black">
//                 <span>Shipping:</span>
//                 <span>Free</span>
//               </div>

//               <div className="flex justify-between font-semibold text-black">
//                 <span>Total:</span>
//                 <span>$1750</span>
//               </div>

//             </div>

//             {/* Payment */}
//             <div className="mt-6 space-y-3 text-sm text-black">

//               <label className="flex items-center gap-2">
//                 <input type="radio" name="payment" />
//                 Bank
//               </label>

//               {/* Cards */}
//              <span className="flex items-center gap-3 ml-6"> 
//                 <img src="/image 32.png" alt="" className="h-5" />
//                 <img src="/visa.png" alt="" className="h-5" />
//                 <img src="/Mastercard.png" alt="" className="h-5" />
//                 <img src="/Nagad.png" alt="" className="h-5" /></span>
              

//               <label className="flex items-center gap-2">
//                 <input type="radio" name="payment" defaultChecked />
//                 Cash on delivery
//               </label>

//             </div>

//             {/* Coupon */}
//             <div className="flex gap-3 mt-6">
//               <input
//                 placeholder="Coupon Code"
//                 className="border px-4 py-2 w-full rounded text-black"
//               />
//               <button className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600">
//                 Apply Coupon
//               </button>
//             </div>

//             {/* Order Button */}
//             <button className="mt-6 bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 text-black">
//               Place Order
//             </button>

//           </div>

//         </div>

//       </div>

//       {/* Reusable Input Style */}
//       <style jsx>{`
//         .input {
//           background: #e5e5e5;
//           padding: 12px;
//           border-radius: 4px;
//           outline: none;
//           font-size: 14px;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default CheckoutPage;


"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const CheckoutPage = () => {
  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        {/* ================= BREADCRUMB ================= */}
        <p className="text-sm text-gray-500 mb-10">
          <Link href="/account" className="hover:text-black">
            Account
          </Link>{" "}
          /{" "}
          <Link href="/myaccount" className="hover:text-black">
            My Account
          </Link>{" "}
          /{" "}
          <Link href="/product" className="hover:text-black">
            Product
          </Link>{" "}
          /{" "}
          <Link href="/cart" className="hover:text-black">
            View Cart
          </Link>{" "}
          /{" "}
          <span className="text-black">CheckOut</span>
        </p>

        <div className="grid grid-cols-2 gap-16">

          {/* ================= LEFT FORM ================= */}
          <div>
            <h2 className="text-2xl font-semibold mb-8 text-black">
              Billing Details
            </h2>

            <div className="flex flex-col gap-4 text-black">

              <input placeholder="First Name *" className="input" />
              <input placeholder="Company Name" className="input" />
              <input placeholder="Street Address *" className="input" />
              <input placeholder="Apartment, floor, etc. (optional)" className="input" />
              <input placeholder="Town/City *" className="input" />
              <input placeholder="Phone Number *" className="input" />
              <input placeholder="Email Address *" className="input" />

              {/* Checkbox */}
              <label className="flex items-center gap-2 text-sm mt-2">
                <input type="checkbox" defaultChecked className="accent-red-500" />
                Save this information for faster check-out next time
              </label>

            </div>
          </div>

          {/* ================= RIGHT SUMMARY ================= */}
          <div>

            {/* Products */}
            <div className="space-y-4 mb-6 text-black">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Image src="/monitor.png" alt="monitor" width={40} height={40} />
                  <p>LCD Monitor</p>
                </div>
                <span>$650</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Image src="/gamepad.png" alt="gamepad" width={40} height={40} />
                  <p>H1 Gamepad</p>
                </div>
                <span>$1100</span>
              </div>

            </div>

            {/* Totals */}
            <div className="border-t border-gray-300 pt-4 text-sm space-y-3 text-black">

              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>$1750</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>$1750</span>
              </div>

            </div>

            {/* Payment */}
            <div className="mt-6 space-y-3 text-sm text-black">

              <label className="flex items-center gap-2">
                <input type="radio" name="payment" />
                Bank
              </label>

              {/* Payment Icons */}
              <div className="flex items-center gap-3 ml-6">
                <img src="/image 32.png" alt="bkash" className="h-5" />
                <img src="/visa.png" alt="visa" className="h-5" />
                <img src="/Mastercard.png" alt="mastercard" className="h-5" />
                <img src="/Nagad.png" alt="nagad" className="h-5" />
              </div>

              <label className="flex items-center gap-2">
                <input type="radio" name="payment" defaultChecked />
                Cash on delivery
              </label>

            </div>

            {/* Coupon */}
            <div className="flex gap-3 mt-6">
              <input
                placeholder="Coupon Code"
                className="border px-4 py-2 w-full rounded text-black"
              />
              <button className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600">
                Apply Coupon
              </button>
            </div>

            {/* Order Button */}
            <button className="mt-6 bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600">
              Place Order
            </button>

          </div>

        </div>

      </div>

      {/* Reusable Input Style */}
      <style jsx>{`
        .input {
          background: #e5e5e5;
          padding: 12px;
          border-radius: 4px;
          outline: none;
          font-size: 14px;
        }
      `}</style>
    </section>
  );
};

export default CheckoutPage;