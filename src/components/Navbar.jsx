import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import logo from "../assets/logo-digi.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "হোম", href: "#" },
    { name: "সার্ভিস", href: "#services" },
    { name: "আমাদের সম্পর্কে", href: "#about" },
    { name: "যোগাযোগ", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-pink-50 via-white to-pink-50"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + Brand */}
        <motion.a
          href="/"
          className="flex items-center space-x-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={logo}
            alt="SmeCube Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-2xl font-bold">
            <span className="text-pink-600">sme</span>
            <span className="text-black">cube</span>
          </span>
        </motion.a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-gray-700 font-medium hover:text-pink-600 transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#"
            className="bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition-colors duration-300"
          >
            ক্লায়েন্ট এরিয়া
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white/90 backdrop-blur-md shadow-md rounded-b-2xl px-4 py-4 space-y-4"
        >
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="block text-gray-700 font-medium hover:text-pink-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#"
            className="block bg-pink-600 text-center text-white px-4 py-2 rounded-full hover:bg-pink-700 transition-colors duration-300"
          >
            ক্লায়েন্ট এরিয়া
          </a>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
