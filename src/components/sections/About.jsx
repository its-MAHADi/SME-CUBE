import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import digi from "../../assets/digi5.webp";

const fadeIn = (direction = "up", delay = 0) => {
  return {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    show: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: "easeOut",
      },
    },
  };
};

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-white via-pink-50 to-pink-100 relative overflow-hidden"
    >
      {/* subtle floating gradient shapes */}
      <div className="absolute top-20 -left-10 w-72 h-72 bg-pink-200 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 -right-10 w-80 h-80 bg-purple-200 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-14 relative z-10">
        {/* Image */}
        <motion.div
          variants={fadeIn("left", 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl hover:shadow-pink-300/50 transition-shadow duration-500">
            <img
              src={digi}
              alt="about"
              className="w-full object-cover h-80 md:h-[28rem] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="w-full md:w-1/2 space-y-6"
        >
          <h3 className="text-3xl md:text-4xl font-bold leading-snug bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            SME CUBE — আপনার ব্যবসার ডিজিটাল সহযোগী
          </h3>

          <p className="text-gray-700 leading-relaxed text-base md:text-lg">
            আমরা ছোট ও মাঝারি উদ্যোক্তাদের জন্য আধুনিক, কার্যকর এবং ব্যবহারবান্ধব ডিজিটাল
            সল্যুশন তৈরি করি। আমাদের লক্ষ্য — কম খরচে বেশি ভ্যালু, দ্রুত ডেলিভারি এবং
            সর্বোচ্চ ট্রান্সপারেন্সি নিশ্চিত করা।
          </p>

          <div className="space-y-4">
            {[
              "কাস্টম ডিজাইন ও ব্র্যান্ডিং",
              "ই-কমার্স সেটআপ ও পেমেন্ট ইন্টিগ্রেশন",
              "মাসিক রিটেইনার সাপোর্ট ও সেভিং ডিল",
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeIn("up", 0.3 + i * 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-start gap-3"
              >
                <FaCheckCircle className="text-pink-600 text-xl mt-1 animate-pulse" />
                <span className="text-gray-800 font-medium text-lg">{item}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-7 py-3 rounded-full shadow-lg hover:shadow-pink-300/50 transition-all duration-500 font-semibold text-lg"
          >
            আমাদের সম্পর্কে জানুন →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
