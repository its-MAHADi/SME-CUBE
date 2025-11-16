import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testis = [
  {
    name: "রহিম আহমেদ",
    role: "প্রতিষ্ঠাতা",
    text: "SME Cube আমাদের দোকানকে অনলাইনে নিয়ে আসতে সাহায্য করেছে। দ্রুত এবং পেশাদার।",
  },
  {
    name: "সাবিনা খাতুন",
    role: "বিক্রয় ম্যানেজার",
    text: "ডিজাইন খুব সুন্দর হয়েছে। কাস্টমার সার্ভিস বেশ ভাল।",
  },
  {
    name: "তানভীর",
    role: "ব্যবসায়ী",
    text: "তাদের ই-কমার্স সল্যুশন আমাদের সেল বাড়িয়েছে।",
  },
];

const Testimonials = () => {
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((p) => (p - 1 + testis.length) % testis.length);
  const next = () => setIdx((p) => (p + 1) % testis.length);

  return (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.h3
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-black mb-10"
        >
          গ্রাহকদের <span className="text-pink-600">মতামত</span>
        </motion.h3>

        <div className="max-w-3xl mx-auto relative">
          {/* Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-pink-100 p-10 rounded-2xl shadow-lg"
            >
              <p className="text-lg text-gray-700 italic leading-relaxed mb-6">
                “{testis[idx].text}”
              </p>
              <h4 className="font-semibold text-pink-600 text-lg">
                {testis[idx].name}
              </h4>
              <p className="text-sm text-gray-500">{testis[idx].role}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 hidden md:block">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-white shadow hover:bg-pink-600 hover:text-white transition"
            >
              <FaChevronLeft />
            </button>
          </div>
          <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 hidden md:block">
            <button
              onClick={next}
              className="p-3 rounded-full bg-white shadow hover:bg-pink-600 hover:text-white transition"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-3 mt-6">
            {testis.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === idx ? "bg-pink-600 scale-110" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
