import React from "react";
import { motion } from "framer-motion";
import { Building2, Globe2, Lightbulb, Users } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Building2 size={26} />,
      title: "Established Legacy",
      desc: "Over a decade of trust, innovation, and excellence in financial services.",
    },
    {
      icon: <Users size={26} />,
      title: "Client First",
      desc: "We prioritize relationships, not transactions — delivering tailored solutions.",
    },
    {
      icon: <Lightbulb size={26} />,
      title: "Innovative Thinking",
      desc: "We merge financial expertise with modern technology to transform wealth growth.",
    },
    {
      icon: <Globe2 size={26} />,
      title: "Global Reach",
      desc: "From local investors to global markets — we make finance borderless.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 text-slate-900">
      {/* Animated Background Glow */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.15) 0%, transparent 60%), radial-gradient(circle at 70% 70%, rgba(99,102,241,0.15) 0%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
      ></motion.div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl px-4 pt-20 pb-16 mx-auto text-center"
      >
        <h1 className="text-4xl font-bold text-slate-800 md:text-5xl">
          About 
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-base text-slate-600">
          We are building the future of finance — empowering investors, enterprises,
          and institutions to make smarter, faster, and safer financial decisions.
        </p>

        {/* Floating motion cards */}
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

      {/* Highlights Section */}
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

      {/* Timeline Section */}
      <section className="relative z-10 max-w-6xl px-6 mx-auto mt-24 mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-3xl font-bold text-center"
        >
          Our Journey
        </motion.h2>

        <div className="relative ml-6 border-l-2 border-blue-200">
          {[
            {
              year: "2013",
              text: "Founded with a mission to make finance accessible to everyone.",
            },
            {
              year: "2017",
              text: "Launched digital investment platform, reaching 50,000+ clients.",
            },
            {
              year: "2020",
              text: "Expanded into wealth analytics, AI-powered advisory, and global trading.",
            },
            {
              year: "2024",
              text: "Became a trusted financial partner for leading corporates & institutions.",
            },
          ].map((milestone, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="mb-10 ml-4"
            >
              <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] border-2 border-white"></div>
              <h3 className="text-lg font-semibold text-blue-700">{milestone.year}</h3>
              <p className="mt-1 text-slate-700">{milestone.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 px-6 pb-24 text-center"
      >
        <h2 className="text-3xl font-bold text-slate-800">
          Together, we build <span className="text-blue-700">Financial Confidence.</span>
        </h2>
        <p className="max-w-2xl mx-auto mt-3 text-slate-600">
          We believe in growing with our clients — every success story starts with trust, 
          innovation, and collaboration.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 mt-6 text-white bg-blue-700 rounded-full shadow-md hover:bg-blue-800"
        >
          Learn More
        </motion.button>
      </motion.section>
    </div>
  );
}
