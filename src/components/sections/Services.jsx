import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaLaptopCode,
  FaPaintBrush,
  FaBullhorn,
  FaCloud,
} from "react-icons/fa";

const services = [
  { title: "ফেসবুক বুস্টিং", icon: <FaBullhorn size={42} />, color: "from-blue-100 to-blue-50" },
  { title: "ই-কমার্স সল্যুশন", icon: <FaShoppingCart size={42} />, color: "from-green-100 to-green-50" },
  { title: "ডেভেলপ ওয়েবসাইট", icon: <FaLaptopCode size={42} />, color: "from-pink-100 to-pink-50" },
  { title: "ডোমেইন ও হোস্টিং", icon: <FaCloud size={42} />, color: "from-purple-100 to-purple-50" },
  { title: "ল্যান্ডিং পেজ ডিজাইন", icon: <FaPaintBrush size={42} />, color: "from-red-100 to-red-50" },
  { title: "এসএমএস মার্কেটিং", icon: <FaBullhorn size={42} />, color: "from-emerald-100 to-emerald-50" },
  { title: "ব্র্যান্ড পেইজ স্ট্রাটেজি", icon: <FaPaintBrush size={42} />, color: "from-blue-100 to-blue-50" },
  { title: "গ্রাফিক ডিজাইন", icon: <FaPaintBrush size={42} />, color: "from-pink-100 to-pink-50" },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800"
        >
          🌟 আমাদের <span className="text-pink-600">সার্ভিস সমূহ</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 max-w-2xl mx-auto mb-12"
        >
          আপনার ব্যবসাকে অনলাইনে এগিয়ে নিতে আমরা দিচ্ছি সম্পূর্ণ ডিজিটাল সল্যুশন — মার্কেটিং থেকে শুরু করে ওয়েব ডেভেলপমেন্ট পর্যন্ত সবকিছু এক জায়গায়।
        </motion.p>

        {/* Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-br ${service.color} rounded-2xl shadow-lg p-8 text-center relative overflow-hidden group hover:shadow-xl hover:shadow-pink-100 transition`}
            >
              {/* Icon */}
              <motion.div
                className="flex items-center justify-center text-pink-600 mb-4 group-hover:scale-110 transition-transform"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {service.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                পেশাদার টিম দ্বারা দ্রুত, নিরাপদ ও মানসম্মত সেবা নিশ্চিত করা হয়।
              </p>

              {/* Hover Glow Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-transparent opacity-0 group-hover:opacity-30 transition duration-500 rounded-2xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
