import React from "react";
import { motion } from "framer-motion";
import { Building2, Globe2, Lightbulb, Users } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
  }),
};

export default function About() {
  const highlights = [];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-900">
      {/* Animated Background Glow */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.15) 0%, transparent 60%), radial-gradient(circle at 70% 70%, rgba(99,102,241,0.15) 0%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      ></motion.div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl px-6 pt-20 pb-16 mx-auto text-center md:px-8"
      >
        <h1 className="font-serif text-3xl font-bold md:text-4xl">
          About
        </h1>
        <p className="mt-3 mb-6 text-sm font-thin text-gray-600">
          We are building the future of finance — empowering investors, enterprises,
          and institutions to make smarter, faster, and safer financial decisions.
        </p>

        {/* Image + Text Section */}
        <motion.div
          className="flex flex-col items-center gap-10 mt-16 md:flex-row md:gap-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          {/* Image Container with gradient border */}
          <motion.div
            className="relative flex-1 w-full overflow-hidden shadow-2xl rounded-3xl group"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5 }}
          >
            {/* Border Accent (left side) */}
            <div className="absolute left-0 top-0 h-full w-[6px] bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 rounded-l-3xl"></div>

            {/* You can change side → for right side border, move the div to right-0 */}

            <img
              src="https://www.relakhs.com/wp-content/uploads/2023/05/Reliance-Home-Finance-NCDs-_-Latest-Public-Issue-Details.jpg"
              alt="Modern Solutions"
              className="object-cover w-full h-full max-h-[380px] rounded-3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-indigo-500/10"></div>
          </motion.div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="mb-4 text-3xl font-bold text-blue-900 md:text-4xl">
              Transform Your Business
            </h3>
            <p className="mb-6 text-base text-justify text-gray-700 md:text-lg">
              At Financial Fortress, we believe that good financial planning is absolutely key to everyone at all stages of their lives to ensure total financial security, protect your loved ones and allow absolute peace of mind.
            </p>
             <p className="mb-6 text-base text-justify text-gray-700 md:text-lg">
              To be a World Class Energy Company known for caring and delighting the customers with high quality products and innovative services across domestic and international markets with aggressive growth and delivering superior financial performance. 
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 text-white shadow-lg bg-gradient-to-r from-indigo-600 to-blue-400 rounded-xl hover:opacity-90"
            >
              Explore More
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Glows */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{ delay: 1, duration: 6, repeat: Infinity }}
          className="absolute w-20 h-20 rounded-full bg-blue-100/60 top-20 left-[15%] blur-2xl"
        ></motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 0.5, duration: 5, repeat: Infinity }}
          className="absolute w-24 h-24 rounded-full bg-indigo-100/60 bottom-32 right-[10%] blur-3xl"
        ></motion.div>
      </motion.section>

      {/* Highlights Section (kept same) */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 grid max-w-6xl grid-cols-1 gap-8 px-6 mx-auto md:grid-cols-2 lg:grid-cols-4"
      >
        {highlights.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 border shadow-md bg-white/80 backdrop-blur-lg rounded-2xl border-slate-100 hover:shadow-xl"
          >
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 text-blue-700 bg-blue-50 rounded-xl">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold text-center">{item.title}</h3>
            <p className="mt-2 text-sm text-center text-slate-600">{item.desc}</p>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
