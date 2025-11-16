import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-pink-50 via-white to-blue-50 py-20">
      <div className="container mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4"
        >
          নিচ থেকে <span className="text-pink-600">সার্ভিস</span> সিলেক্ট করুন এবং 
          আপনার ব্যবসার <span className="text-pink-600">ডিজিটাল যাত্রা</span> শুরু করুন
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-gray-600 max-w-3xl mx-auto mb-8"
        >
          ওয়েবসাইট, ই-কমার্স, গ্রাফিক্স, ডিজিটাল মার্কেটিং ও কাস্টম সল্যুশন — সবকিছু এক জায়গায়। সিম্পল প্রাইসিং ও ২৪/৭ রিসপন্স সাপোর্ট।
        </motion.p>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#services"
            className="px-6 py-3 rounded-full bg-pink-600 text-white font-medium shadow hover:bg-pink-700 transition"
          >
            আমাদের সার্ভিস দেখুন
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-pink-200 text-pink-600 font-medium hover:bg-pink-50 transition"
          >
            এখনই যোগাযোগ করুন
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
