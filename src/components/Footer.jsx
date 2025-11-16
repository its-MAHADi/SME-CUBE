import React from "react";
import logo from "../assets/logo-digi.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-100 to-pink-50 py-10 mt-12">
      <div className="container mx-auto px-6 text-gray-700">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {/* Logo + Brand */}
          <div>
            <div className="flex items-center space-x-2">
              <img
                src={logo}
                alt="SmeCube Logo"
                className="w-10 h-10 object-contain"
              />
              <h4 className="font-bold text-xl">
                <span className="text-black">sme</span>
                <span className="text-pink-600">cube</span>
              </h4>
            </div>
            <p className="max-w-sm mt-3 text-sm leading-relaxed">
              SME CUBE — আপনার ব্যবসার ডিজিটাল সহযোগী। আধুনিক টুল ও সার্ভিস
              দিয়ে আমরা ব্যবসাকে এগিয়ে নিই।
            </p>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <h6 className="font-semibold mb-2">সার্ভিস</h6>
              <ul className="text-sm space-y-2">
                <li>ওয়েবসাইট ডেভেলপমেন্ট</li>
                <li>ই-কমার্স</li>
                <li>গ্রাফিক ডিজাইন</li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-2">গুরুত্বপূর্ণ লিঙ্ক</h6>
              <ul className="text-sm space-y-2">
                <li>প্রাইসিং</li>
                <li>কাজের ধরণ</li>
                <li>যোগাযোগ</li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-2">যোগাযোগ</h6>
              <ul className="text-sm space-y-2">
                <li>info@smecube.bd</li>
                <li>+880 1XXXXXXXXX</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 text-center text-sm text-gray-500">
          ©{new Date().getFullYear()} All Rights Reserved by SME CUBE LTD
        </div>
      </div>
    </footer>
  );
};

export default Footer;
