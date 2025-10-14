import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Links with href pointing to section ids
  const exploreLinks = [
    { name: "About", href: "#aboutus" },
    { name: "Services", href: "#services" },
    { name: "Solution", href: "#solution" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="relative mt-20 overflow-hidden border-t border-gray-700 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-gray-200"
    >
      {/* 🔮 3D Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-30%] left-[-10%] w-[400px] h-[400px] bg-gradient-to-r from-indigo-500/30 to-sky-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-10 px-6 py-16 mx-auto max-w-7xl md:grid-cols-3">
        {/* 🏢 Brand Section */}
        <motion.div variants={fadeUp} className="space-y-4">
          <div className="flex items-center ">
            <div>
              <img
                src="http://reliancecapitals.in/assets/img/logo-four.png"
                alt="Reliance Finance Logo"
                className="w-40 mx-auto h-14"
              />
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Empowering financial growth with technology-driven investment and planning solutions.
          </p>
        </motion.div>

        {/* 🌍 Explore Section */}
        <motion.div variants={fadeUp}>
          <h5 className="relative inline-block mb-3 font-semibold text-white">
            Explore
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500"></span>
          </h5>
          <ul className="space-y-2 text-sm">
            {exploreLinks.map((item) => (
              <motion.li
                key={item.name}
                whileHover={{ x: 6, scale: 1.05, color: "#60A5FA" }}
                className="transition-all duration-300 cursor-pointer hover:text-sky-400"
              >
                <a href={item.href}>{item.name}</a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* 📩 Contact Section */}
        <motion.div variants={fadeUp}>
          <h5 className="relative inline-block mb-3 font-semibold text-white">
            Contact
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-indigo-500 to-sky-400"></span>
          </h5>
          <p className="mb-3 text-sm text-gray-400"><span className="font-bold text-white">Cont -</span>180030011111</p>
          <p className="mb-3 text-sm text-gray-400"><span className="font-bold text-white">Email -</span>info@reliancecapitals.in</p>
          <p className="mb-3 text-sm text-gray-400"><span className="font-bold text-white">Address -</span>6th Floor, Reliance Centre, off Western Express Hwy, Santacruz East Mumbai, Maharashtra 400055</p>
          <p className="mb-4 text-sm text-white">Follow us on social media</p>

          <div className="flex gap-4">
            {[{ icon: Facebook, color: "from-blue-500 to-indigo-600" },
              { icon: Twitter, color: "from-sky-400 to-blue-500" },
              { icon: Linkedin, color: "from-blue-700 to-cyan-600" },
              { icon: Instagram, color: "from-pink-500 to-yellow-500" }].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className={`w-10 h-10 flex items-center justify-center rounded-full text-white bg-gradient-to-br ${item.color} shadow-lg shadow-black/30 cursor-pointer`}
              >
                <item.icon size={18} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ⚙️ Bottom Bar */}
      <motion.div
        variants={fadeUp}
        className="relative z-10 py-5 text-xs text-center text-gray-400 border-t border-gray-700 backdrop-blur-sm"
      >
        <span className="text-gray-300">Designed with ❤️ by </span>
        <span className="font-semibold text-sky-400">Reliance Capital Team</span>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
