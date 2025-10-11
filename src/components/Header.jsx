import React, { useState } from "react";
import { motion,  } from "framer-motion";
import { Menu, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "aboutus" },
    { name: "Services", id: "services" },
    { name: "About", id: "aboutus" },
    { name: "Solution", id: "solution" },
    { name: "Contact", id: "contact" },
  ];

  const handleNav = (id) => {
    navigate("/", { state: { section: id } });
    setIsOpen(false);
  };

  return (
     <header className="sticky top-0 z-40 border-b border-gray-200 backdrop-blur bg-white/60">
        <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <div className="flex items-center justify-center w-10 h-10 font-bold text-white rounded-full bg-gradient-to-br from-indigo-600 to-sky-400">R</div>
              <div>
                <h1 className="text-lg font-semibold">Reliance</h1>
                <p className="text-xs text-gray-500 -mt-0.5">Simplifying tomorrow</p>
              </div>
            </motion.div>

            <nav className="items-center hidden gap-6 ml-8 md:flex">
              <a className="text-sm font-medium hover:text-indigo-600" href="#">Home</a>
              <a className="text-sm font-medium hover:text-indigo-600" href="#aboutus">About</a>
              <a className="text-sm font-medium hover:text-indigo-600" href="#services">Services</a>
              <a className="text-sm font-medium hover:text-indigo-600" href="#solution">Solutions</a>
              <a className="text-sm font-medium hover:text-indigo-600" href="#contact">Contact</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="items-center hidden gap-2 px-3 py-1 bg-white border border-gray-200 rounded-lg md:flex">
              <Search size={16} />
              <input className="text-sm outline-none w-36" placeholder="Search products" />
            </div>

            <button className="items-center hidden gap-2 px-4 py-2 text-sm font-medium text-white transition bg-indigo-600 rounded-lg md:inline-flex hover:bg-indigo-700">
              Get Started
            </button>

            <button className="p-2 rounded-md md:hidden hover:bg-gray-100">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

  );
};

export default Header;
