import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-16 ">
      <div className="container mx-auto px-6">
        <motion.h2 initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.6}} className="text-2xl md:text-3xl font-bold text-center mb-6">
          যোগাযোগ <span className="text-pink-600">করুন</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} transition={{duration:0.6}} className="p-6 rounded-xl bg-pink-50">
            <h4 className="font-semibold mb-4">অফিস ঠিকানা</h4>
            <p className="text-gray-700 mb-4">১২৩, বিজয় রোড, ঢাকাঃ ১২১২</p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FaPhone className="text-pink-600" />
                <span className="text-gray-700">+880 1XXXXXXXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-pink-600" />
                <span className="text-gray-700">info@smecube.bd</span>
              </div>
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-pink-600" />
                <span className="text-gray-700">ঢাকা, বাংলাদেশ</span>
              </div>
            </div>
          </motion.div>

          <motion.form initial={{opacity:0, x:20}} whileInView={{opacity:1, x:0}} transition={{duration:0.6}} className="p-6 rounded-xl bg-blue-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="p-3 rounded-md border border-gray-200" placeholder="তোমার নাম" />
              <input className="p-3 rounded-md border border-gray-200" placeholder="ইমেইল" />
            </div>
            <textarea className="w-full mt-4 p-3 rounded-md border border-gray-200" rows="5" placeholder="বার্তা লিখুন" />
            <div className="mt-4">
              <button type="submit" className="px-6 py-2 rounded-full bg-pink-600 text-white">পাঠিয়ে দিন</button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
