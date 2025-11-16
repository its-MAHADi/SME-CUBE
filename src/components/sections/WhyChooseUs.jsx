import { motion } from "framer-motion";
import { FaClock, FaUsers, FaRocket, FaShieldAlt } from "react-icons/fa";

const reasons = [
  {
    title: "দ্রুত ডেলিভারি",
    desc: "প্রকল্প সময়মতো ডেলিভারি দেওয়া হয়।",
    icon: <FaClock className="text-3xl md:text-4xl" />,
  },
  {
    title: "ট্যালেন্টেড টিম",
    desc: "যোগ্য এবং অভিজ্ঞ ডেভেলপার ও ডিজাইনার।",
    icon: <FaUsers className="text-3xl md:text-4xl" />,
  },
  {
    title: "স্কেলযোগ্য সল্যুশন",
    desc: "ব্যবসার বাড়ার সাথে সাথে সিস্টেম স্কেল করা যায়।",
    icon: <FaRocket className="text-3xl md:text-4xl" />,
  },
  {
    title: "নিরাপদ ও নির্ভরযোগ্য",
    desc: "ডাটা ও পেইমেন্ট সিকিউরিটি নিশ্চিত।",
    icon: <FaShieldAlt className="text-3xl md:text-4xl" />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-black"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          কেন আমাদের <span className="text-pink-600">বেছে নেবেন?</span>
        </motion.h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all text-center border border-pink-100"
            >
              {/* Icon Wrapper */}
              <div className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-pink-50 text-pink-600 shadow-inner mb-6">
                {r.icon}
              </div>

              {/* Title */}
              <h4 className="font-semibold text-lg text-black mb-3">
                {r.title}
              </h4>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
