import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Menu, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  // ===== Slider Data =====
  const slides = [
    {
      title: "Welcome to",
      highlight: "Reliance Finance",
      desc: "Transforming your financial dreams into reality with trust, technology, and transparency.",
      img: "Image/img3.jpeg",
    },
    {
      title: "Your Loan,",
      highlight: "Simplified",
      desc: "Quick, paperless, and transparent loan solutions designed for every need.",
      img: "Image/img2.jpeg",
    },
    {
      title: "Instant Approval",
      highlight: "Made Easy",
      desc: "With cutting-edge digital tools, get your loan approved instantly and securely.",
      img: "Image/img4.jpeg",
    },
  ];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % slides.length);
  const prev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  // ===== Header State =====
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "aboutus" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];
  const handleNav = (id) => {
    navigate("/", { state: { section: id } });
    setIsOpen(false);
  };
  const handleApplyNow = () => {
    navigate("apply");
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-40 ">
        <div className="flex items-center justify-between px-4 py-2 mx-auto max-w-7xl md:px-6">
          <div className="flex items-center gap-4 md:gap-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <img src="Image/img1.png" alt="Logo" className="w-32 h-20 md:w-32 md:h-20" />
            </motion.div>

            <nav className="items-center hidden gap-8 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  className="text-sm font-medium text-white cursor-pointer md:text-lg hover:text-indigo-400"
                  onClick={() => handleNav(item.id)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <div className="items-center hidden gap-2 px-2 py-1 bg-white border border-gray-200 rounded-lg md:flex">
              <Search size={16} />
              <input className="w-24 text-xs outline-none md:text-sm md:w-36" placeholder="Search" />
            </div>
            <button
              onClick={handleApplyNow}
              className="hidden px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg text-center-white md:inline-flex hover:bg-indigo-700"
            >
              Apply Now
            </button>
            <button
              className="p-2 rounded-md md:hidden hover:bg-gray-100"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Menu size={30} />
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-start gap-2 px-4 py-4 bg-white border-t md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                className="text-sm font-medium cursor-pointer hover:text-indigo-600"
                onClick={() => handleNav(item.id)}
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={handleApplyNow}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg w-36 hover:bg-indigo-700"
            >
              Apply Now
            </button>
          </motion.nav>
        )}
      </header>

      {/* ===== Slider ===== */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0 flex flex-col-reverse items-center justify-center w-full h-full gap-6 overflow-hidden text-white md:flex-row"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Left Text */}
          <motion.div
            className="z-20 flex flex-col justify-center max-w-xl px-4 text-center md:px-12 md:text-left"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="mb-2 text-xs font-semibold tracking-wide text-indigo-400 uppercase md:text-sm">
              Finance Simplified
            </span>
            <h1 className="text-3xl font-bold leading-snug md:text-6xl">
              {slides[index].title}{" "}
              <span className="text-indigo-500">{slides[index].highlight}</span>
            </h1>
            <p className="mt-4 text-sm text-gray-300 md:text-lg">{slides[index].desc}</p>
            <motion.a
              href="/apply"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 mt-4 text-sm font-medium text-white bg-indigo-600 rounded-full shadow-lg w-60 md:px-6 md:py-3 md:mt-8"
            >
              Apply Now
              <ChevronRight size={18} />
            </motion.a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative flex items-center justify-center w-full h-64 md:h-full md:w-1/2"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <img
              src={slides[index].img}
              alt={slides[index].highlight}
              className="object-cover w-full h-full rounded-none md:rounded-l-[60px] brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-700/20 via-transparent to-purple-500/20 mix-blend-overlay animate-pulse" />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        className="absolute z-30 flex items-center justify-center w-10 h-10 text-white transition rounded-full bg-black/40 left-3 top-1/2 md:w-12 md:h-12 md:left-6 hover:bg-black/60"
      >
        <ChevronLeft size={20} className="md:size-24" />
      </button>
      <button
        onClick={next}
        className="absolute z-30 flex items-center justify-center w-10 h-10 text-white transition rounded-full bg-black/40 right-3 top-1/2 md:w-12 md:h-12 md:right-6 hover:bg-black/60"
      >
        <ChevronRight size={20} className="md:size-24" />
      </button>

      {/* Background Animated Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black opacity-60 animate-gradient" />
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientShift 10s ease infinite;
          }
        `}
      </style>
    </div>
  );
}
