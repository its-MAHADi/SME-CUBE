import React from "react";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { FaRocket, FaUsers, FaHeadset, FaClock, FaCogs } from "react-icons/fa";

const MarqueeSection = () => {
  const highlights = [
    { icon: <FaRocket />, text: "🚀 ১০০০+ সফল প্রজেক্ট সম্পন্ন" },
    { icon: <FaUsers />, text: "🤝 ৫০০+ সন্তুষ্ট ক্লায়েন্ট" },
    { icon: <FaHeadset />, text: "📞 ২৪/৭ কাস্টমার সাপোর্ট" },
    { icon: <FaClock />, text: "⏱️ সময়মতো প্রজেক্ট ডেলিভারি" },
    { icon: <FaCogs />, text: "⚙️ কাস্টম সফটওয়্যার সল্যুশন" },
    { icon: <FaRocket />, text: "🌐 ডিজিটাল ট্রান্সফরমেশনে সহায়তা" },
    { icon: <FaUsers />, text: "💼 ১৫+ বছরের ইন্ডাস্ট্রি এক্সপেরিয়েন্স" },
  ];

  return (
    <section className="py-10 bg-gradient-to-r from-blue-50 via-white to-pink-50 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center text-2xl md:text-4xl font-bold text-gray-800 mb-6"
        >
          📢 আমাদের <span className="text-pink-600">সাফল্যের গল্প</span>
        </motion.h2>

        {/* Marquee Animation */}
        <div className="bg-white/80 rounded-full shadow-inner py-10 px-2 border border-pink-100 hover:shadow-lg transition">
          <Marquee
            gradient={false}
            speed={60}
            pauseOnHover={true}
            className="text-gray-700 text-base md:text-lg font-semibold space-x-8"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 mx-8"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="text-pink-600 text-xl">{item.icon}</span>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
