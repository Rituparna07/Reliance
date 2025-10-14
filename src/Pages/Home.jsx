import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function RelianceHome() {
  const containerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const sections = [
  {
    tag: "Finance — Personal Loans",
    title: "Welcome to",
    highlight: "Reliance Capital",
    desc: "Company known for caring and delighting the customers with high quality products and innovative services across domestic.",
    btn1: "Apply Now",
    btn2: "Contact Us",
    img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
    feature: "Trusted Financial Partner",
    featureDesc: "Serving millions across the country.",
    stats: [
      { label: "Active Clients", value: "1.2M+" },
      { label: "Years of Service", value: "15+" },
      { label: "Branches", value: "850+" },
    ],
    tagColor: "bg-blue-50 text-blue-700",
    gradient: "from-blue-100 to-sky-50",
    svgGradient: ["#3b82f6", "#0ea5e9"],
  },

  // 2. Apply Loan Online Today
  {
    tag: "Apply — Easy Online Loan",
    title: "Apply for a Loan",
    highlight: "Online Today",
    desc: "Fast, paperless personal loan application with instant eligibility check and approval. Get funds in your bank in minutes.",
    btn1: "Apply Now",
    btn2: "Check Status",
    img: "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80",
    feature: "Completely Online Process",
    featureDesc: "No paperwork. No waiting.",
    stats: [
      { label: "Approval Time", value: "2 mins" },
      { label: "Disbursed", value: "₹2,000 Cr+" },
      { label: "Customer Rating", value: "4.9★" },
    ],
    tagColor: "bg-orange-50 text-orange-700",
    gradient: "from-orange-100 to-yellow-50",
    svgGradient: ["#f97316", "#f59e0b"],
  },

  // 3. Instant Loans up to ₹5 Lac
  {
    tag: "Limited Offer — Instant Loan",
    title: "Instant personal loans",
    highlight: "up to ₹5 Lac",
    desc: "Get instant approval and disbursal on your loan application. Minimal documents and best-in-class interest rates.",
    btn1: "Apply Now",
    btn2: "Know More",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    feature: "Limited Time Offer",
    featureDesc: "Zero processing fee this month.",
    stats: [
      { label: "Loan Limit", value: "₹5,00,000" },
      { label: "Processing Fee", value: "₹0" },
      { label: "Tenure", value: "6-60 months" },
    ],
    tagColor: "bg-green-50 text-green-700",
    gradient: "from-green-100 to-emerald-50",
    svgGradient: ["#10b981", "#22c55e"],
  },
  ];

  // Auto horizontal scroll every 6s
  useEffect(() => {
    const container = containerRef.current;
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % sections.length;
      setCurrentIndex(nextIndex);
      container.scrollTo({
        left: container.clientWidth * nextIndex,
        behavior: "smooth",
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex, sections.length]);

  // Manual scroll functions
  const scrollPrev = () => {
    const prev = (currentIndex - 1 + sections.length) % sections.length;
    setCurrentIndex(prev);
    containerRef.current.scrollTo({
      left: containerRef.current.clientWidth * prev,
      behavior: "smooth",
    });
  };

  const scrollNext = () => {
    const next = (currentIndex + 1) % sections.length;
    setCurrentIndex(next);
    containerRef.current.scrollTo({
      left: containerRef.current.clientWidth * next,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative bg-gray-50">
      {/* Horizontal scroll container */}
      <div
        ref={containerRef}
        className="flex w-full h-screen overflow-hidden snap-x snap-mandatory scroll-smooth"
        style={{
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE & Edge
        }}
      >
        {/* Hide scrollbar for Chrome, Safari */}
        <style>{`
          div::-webkit-scrollbar { display: none; }
        `}</style>

        {sections.map((s, i) => (
          <motion.section
            key={i}
            className={`snap-start flex-shrink-0 w-full h-screen px-6 py-1 mx-auto max-w-7xl space-y-24 grid items-center grid-cols-1 gap-10 lg:grid-cols-2 ${
              i % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Left Side */}
            <motion.div variants={itemVariants}>
              <div
                className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${s.tagColor}`}
              >
                {s.tag}
              </div>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
                {s.title}
                <span className="text-indigo-600"> {s.highlight}</span>
              </h2>

              <p className="max-w-xl mt-4 text-gray-600">{s.desc}</p>

              <div className="flex flex-wrap gap-3 mt-8">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  className="inline-flex items-center gap-2 px-5 py-3 font-medium text-white bg-indigo-600 rounded-lg shadow-md"
                  href="/apply"
                >
                  {s.btn1}
                  <ChevronRight size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm border border-gray-200 rounded-lg"
                  href="/apply"
                >
                  {s.btn2}
                </motion.a>
              </div>

              <motion.div className="grid max-w-md grid-cols-3 gap-4 mt-8">
                {s.stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="p-3 bg-white rounded-lg shadow-sm"
                  >
                    <div className="text-sm text-gray-500">{stat.label}</div>
                    <div className="text-xl font-semibold">{stat.value}</div>
                  </motion.div>
                ))}
              </motion.div>

            </motion.div>

            {/* Right Side */}
            <motion.div variants={itemVariants} className="relative">
              <div
                className={`aspect-[4/3] w-full rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center overflow-hidden shadow-lg`}
              >
                <div className="relative overflow-hidden shadow-2xl rounded-2xl">
                  <img
                    src={s.img}
                    alt={s.feature}
                    className="object-cover w-full h-[400px]"
                  />
                  <div className="mb-2 text-lg font-bold text-center text-gray-600">
                    {s.desc.split(".")[0]}.
                  </div>
                </div>

                <motion.svg
                  className="absolute -left-8 -top-8 opacity-40"
                  width="240"
                  height="240"
                  viewBox="0 0 240 240"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 20,
                    ease: "linear",
                  }}
                >
                  <circle cx="120" cy="120" r="120" fill="url(#g1)" />
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor={s.svgGradient[0]} />
                      <stop offset="1" stopColor={s.svgGradient[1]} />
                    </linearGradient>
                  </defs>
                </motion.svg>

                <div className="absolute transform -right-8 bottom-6 rotate-6">
                  <div className="w-48 p-3 bg-white border border-gray-100 shadow-md rounded-xl">
                    <div className="text-xs text-gray-500">Featured</div>
                    <div className="mt-1 font-medium">{s.feature}</div>
                    <div className="mt-2 text-sm text-gray-500">
                      {s.featureDesc}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.section>
        ))}
      </div>

      {/* Manual scroll buttons */}
      <button
        onClick={scrollPrev}
        className="absolute z-50 p-3 transform -translate-y-1/2 bg-white rounded-full shadow-md top-1/2 left-4"
      >
        {"<"}
      </button>
      <button
        onClick={scrollNext}
        className="absolute z-50 p-3 transform -translate-y-1/2 bg-white rounded-full shadow-md top-1/2 right-4"
      >
        {">"}
      </button>
    </div>
  );
}
