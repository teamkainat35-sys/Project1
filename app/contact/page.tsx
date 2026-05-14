"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";

const ContactPage = () => {
  return (
        // <div className="border-t border-gray-300 my-10"></div>

    <section className="w-full bg-[#F5F5F5] min-h-screen py-16 px-6">
       

      <div className="max-w-[1200px] mx-auto text-black">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-10">
          Home / <span className="text-black">Contact</span>
        </p>

        <div className="grid grid-cols-3 gap-8">

          {/* ================= LEFT SIDE ================= */}
          <div className="col-span-1 bg-white p-8 rounded-md shadow-sm">

            {/* Call */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white">
                <Phone size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-black mb-1">
                  Call To Us
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  We are available 24/7, 7 days a week.
                </p>
                <p className="text-sm text-black">
                  Phone: +8801611112222
                </p>
              </div>
            </div>

            <hr className="my-6" />

            {/* Write */}
            <div className="flex items-start gap-4 text-black">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white">
                <Mail size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-black mb-1">
                  Write To US
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  Fill out our form and we will contact you within 24 hours.
                </p>
                <p className="text-sm text-black">
                  Emails: customer@exclusive.com
                </p>
                <p className="text-sm text-black">
                  Emails: support@exclusive.com
                </p>
              </div>
            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="col-span-2 bg-white p-8 rounded-md shadow-sm">

            {/* Inputs */}
            <div className="grid grid-cols-3 gap-4 mb-4 text-black">
              <input
                type="text"
                placeholder="Your Name *"
                className="bg-gray-100 p-3 rounded outline-none text-sm"
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="bg-gray-100 p-3 rounded outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Your Phone *"
                className="bg-gray-100 p-3 rounded outline-none text-sm"
              />
            </div>

            {/* Message */}
            <textarea
              placeholder="Your Message"
              rows={8}
              className="w-full bg-gray-100 p-4 rounded outline-none text-sm mb-6"
            ></textarea>

            {/* Button */}
            <div className="flex justify-end">
              <button className="bg-red-500 text-white px-6 py-3 rounded text-sm hover:bg-red-600 transition">
                Send Massage
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactPage;