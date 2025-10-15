// src/components/FloatingCallButton.js
import React from "react";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";

const FloatingCallButton = () => {
  return (
    <motion.a
      href="https://wa.me/918282838499" // WhatsApp direct chat
      target="_blank" // open in new tab
      rel="noopener noreferrer"
      className="fixed z-50 flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-lg cursor-pointer bottom-8 right-4"
      animate={{
        rotate: [0, 15, -10, 10, -10, 10, 0], // subtle ring rotation
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.2, backgroundColor: "#16a34a" }} // hover effect
    >
      <Phone className="text-white w-7 h-7" />
    </motion.a>
  );
};

export default FloatingCallButton;
