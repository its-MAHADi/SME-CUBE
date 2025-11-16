import { motion } from "framer-motion";
import CountUp from "react-countup";
import { FaCheckCircle, FaSmile, FaGlobeAsia, FaAward } from "react-icons/fa";

const stats = [
  { label: "সফল প্রজেক্ট", value: 1700, icon: <FaCheckCircle className="text-3xl text-pink-600" /> },
  { label: "সন্তুষ্ট ক্লায়েন্ট", value: 920, icon: <FaSmile className="text-3xl text-pink-600" /> },
  { label: "দেশে সার্ভিস", value: 18, icon: <FaGlobeAsia className="text-3xl text-pink-600" /> },
  { label: "বছর অভিজ্ঞতা", value: 9, icon: <FaAward className="text-3xl text-pink-600" /> },
];

const Achievements = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
        >
          আমাদের <span className="text-pink-600">সাফল্য</span>
        </motion.h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="bg-white/70 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300 p-6 rounded-2xl text-center border border-pink-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Icon */}
              <div className="flex justify-center items-center mb-4">
                {s.icon}
              </div>

              {/* CountUp Component */}
              <motion.span
                className="text-3xl md:text-4xl font-extrabold text-pink-600"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <CountUp end={s.value} duration={3} separator="," />
              </motion.span>

              {/* Label */}
              <p className="mt-2 text-black font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
