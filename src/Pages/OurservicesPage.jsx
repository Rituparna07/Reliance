import React from "react";
import { motion } from "framer-motion";
import {
  Home,
  Car,
  GraduationCap,
  Briefcase,
  User,
  Rocket,
  ChevronRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Home Loan",
      desc: "Upgrade your lifestyle with a comfortable, modern home tailored to your family’s needs.",
      icon: <Home size={28} className="text-blue-600" />,
      gradient: "from-blue-100 to-blue-50",
    },
    {
      title: "Vehicle Loan",
      desc: "Drive your dream car today with flexible and quick loan approval options.",
      icon: <Car size={28} className="text-cyan-600" />,
      gradient: "from-cyan-100 to-cyan-50",
    },
    {
      title: "Education Loan",
      desc: "Invest in your education and future success with our affordable student loan options.",
      icon: <GraduationCap size={28} className="text-indigo-600" />,
      gradient: "from-indigo-100 to-indigo-50",
    },
    {
      title: "Business Loan",
      desc: "Empower your business with quick funding solutions to fuel your growth.",
      icon: <Briefcase size={28} className="text-emerald-600" />,
      gradient: "from-emerald-100 to-emerald-50",
    },
    {
      title: "Personal Loan",
      desc: "Achieve your personal dreams — from travel to weddings — with low-interest loans.",
      icon: <User size={28} className="text-violet-600" />,
      gradient: "from-violet-100 to-violet-50",
    },
    {
      title: "StartUp Loan",
      desc: "Turn your startup idea into reality with instant funding and minimal paperwork.",
      icon: <Rocket size={28} className="text-rose-600" />,
      gradient: "from-rose-100 to-rose-50",
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-gray-50">
      <div className="absolute bg-blue-800 rounded-full -top-32 -left-32 w-96 h-96 opacity-20 blur-3xl"></div>
      <div className="absolute bg-pink-700 rounded-full -bottom-32 -right-32 w-96 h-96 opacity-20 blur-3xl"></div>

      <div className="relative px-6 mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl font-bold md:text-4xl"
          >
            Our Loan Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 mb-6 text-sm font-thin text-gray-600"
          >
            Choose the perfect loan to reach your personal and business goals.
          </motion.p>
        </header>

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
                boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
className="transition-all duration-300 bg-transparent shadow-md hover:bg-indigo-600/20 p-7 rounded-3xl hover:shadow-lg"

            >
              {/* Icon Container */}
              <div
                className={`w-14 h-14 mb-5 flex items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient}`}
              >
                {s.icon}
              </div>

              {/* Title + Desc */}
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {s.desc}
              </p>

              {/* CTA */}
              <a
                href="#"
                className="inline-flex items-center mt-5 font-medium text-blue-600 transition-colors hover:text-blue-700"
              >
                Apply Now <ChevronRight size={16} className="ml-1" />
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Highlight */}
        <motion.div
          className="max-w-3xl p-10 mx-auto mt-20 text-center text-white shadow-2xl rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-500"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
        >
          <h3 className="mb-3 text-2xl font-semibold">
            Quick & Hassle-Free Approval
          </h3>
          <p className="text-base text-blue-100">
            Experience lightning-fast loan processing and approvals through our
            trusted digital system.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
