"use client";

import React from "react";
import Link from "next/link";

const AccountPage = () => {
  return (
    <section className="w-full bg-[#F5F5F5] py-16 px-6 text-black">
      <div className="max-w-[1200px] mx-auto">

        {/* ================= TOP BAR ================= */}
        <div className="flex justify-between mb-10 text-sm text-gray-500">c
          <p>
            <Link href="/" className="hover:text-black">Home</Link> /{" "}
            <span className="text-black">My Account</span>
          </p>

          <p className="text-gray-500 cursor-pointer hover:text-red-500">
            Welcome!Md Rimel
          </p>
        </div>

        <div className="grid grid-cols-[250px_1fr] gap-10">

          {/* ================= SIDEBAR ================= */}
          <div className="text-sm space-y-6">

            {/* Manage Account */}
            <div>
              <h3 className="font-semibold mb-3">Manage My Account</h3>
              <ul className="space-y-2 ml-2">
                <li className=" text-gray-500 cursor-pointer hover:text-red-500">My Profile</li>
                <li className="text-gray-500 cursor-pointer hover:text-red-500">
                  Address Book
                </li>
                <li className="text-gray-500 cursor-pointer hover:text-red-500">
                  My Payment Options
                </li>
              </ul>
            </div>

            {/* Orders */}
            <div>
              <h3 className="font-semibold mb-3">My Orders</h3>
              <ul className="space-y-2 ml-2">
                <li className="text-gray-500 cursor-pointer hover:text-red-500">
                  My Returns
                </li>
                <li className="text-gray-500 cursor-pointer hover:text-red-500">
                  My Cancellations
                </li>
              </ul>
            </div>

            {/* Wishlist */}
            <div>
              <h3 className="font-semibold mb-3">My WishList</h3>
            </div>

          </div>

          {/* ================= FORM ================= */}
          <div className="bg-white p-8 rounded-md shadow-sm">

            <h2 className="text-red-500 font-semibold mb-6">
              Edit Your Profile
            </h2>

            {/* Inputs */}
            <div className="grid grid-cols-2 gap-6 mb-6">

              <div>
                <label className="text-sm">First Name</label>
                <input placeholder="enter your first name" className="input mt-2" />
              </div>

              <div>
                <label className="text-sm">Last Name</label>
                <input placeholder="enter your last name" className="input mt-2" />
              </div>

              <div>
                <label className="text-sm">Email</label>
                <input placeholder="enter email@gmail.com" className="input mt-2" />
              </div>

              <div>
                <label className="text-sm">Address</label>
                <input placeholder="enter your address" className="input mt-2" />
              </div>

            </div>

            {/* Password */}
            <div className="mb-6">
              <p className="text-sm mb-3">Password Changes</p>

              <div className="flex flex-col gap-4">
                <input placeholder="Current Password" className="input" />
                <input placeholder="New Password" className="input" />
                <input placeholder="Confirm New Password" className="input" />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end items-center gap-6">
              <button className="text-gray-500 hover:text-black">
                Cancel
              </button>

              <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
                Save Changes
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Input Style */}
      <style jsx>{`
        .input {
          width: 100%;
          background: #e5e5e5;
          padding: 10px;
          border-radius: 4px;
          outline: none;
          font-size: 14px;
        }
      `}</style>
    </section>
  );
};
// 

export default AccountPage;