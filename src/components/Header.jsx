import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [show, setShow] = useState(false); // scroll-based visibility
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "aboutus" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];

  const handleNav = (id) => {
    navigate("/", { state: { section: id } });
    setIsOpen(false);
  };

  const handleApplyNow = () => {
    navigate("/apply");
  };

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: show ? 0 : -100 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 z-40 w-full border-gray-200 backdrop-blur bg-black/60"
    >
      <div className="flex items-center justify-between mx-auto max-w-7xl">
        {/* Logo + Desktop Nav */}
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-3"
          >
            <img
              src="Image/img1.png"
              alt="Logo"
              className="h-24 mx-auto w-36"
            />
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden gap-6 ml-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                className="text-lg font-medium text-white cursor-pointer hover:text-indigo-400"
                onClick={() => handleNav(item.id)}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Search + Apply */}
        <div className="flex items-center gap-3">
          <div className="items-center hidden gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg md:flex">
            <Search size={16} />
            <input
              className="text-sm outline-none w-36"
              placeholder="Search products"
            />
          </div>

          <button
            onClick={handleApplyNow}
            className="items-center hidden gap-2 px-4 py-2 text-base font-medium text-white bg-indigo-600 rounded-lg md:inline-flex hover:bg-indigo-700"
          >
            Apply Now
          </button>

          {/* Mobile Menu Button */}
          <button
            className="p-2 rounded-md md:hidden hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu size={30} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-start gap-4 px-6 py-4 bg-white border-t md:hidden"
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
            className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            Apply Now
          </button>
        </motion.nav>
      )}
    </motion.header>
  );
};

export default Header;
