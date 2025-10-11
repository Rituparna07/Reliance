import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function RelianceHome() {
  return (
    <div >
      {/* Hero */}
      <main className="px-6 py-12 mx-auto max-w-7xl">
        <section className="grid items-center grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 text-sm font-medium text-indigo-700 rounded-full bg-indigo-50">
              New — 2025 Sustainability Report
            </div>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">
              Building a connected future,
              <span className="text-indigo-600"> responsibly.</span>
            </h2>

            <p className="max-w-xl mt-4 text-gray-600">
              Reliance brings together technology, energy, and community to
              deliver services that power people and businesses. Explore our
              solutions for digital services, renewable energy, and consumer
              goods.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <motion.a
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-5 py-3 font-medium text-white bg-indigo-600 rounded-lg shadow-md"
                href="#"
              >
                Explore Services
                <ChevronRight size={16} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm border border-gray-200 rounded-lg"
                href="#"
              >
                Sustainability Report
              </motion.a>
            </div>

            <div className="grid max-w-md grid-cols-3 gap-4 mt-8">
              <motion.div
                whileHover={{ y: -6 }}
                className="p-3 bg-white rounded-lg shadow-sm"
              >
                <div className="text-sm text-gray-500">Customers</div>
                <div className="text-xl font-semibold"> 500M</div>
              </motion.div>
              <motion.div
                whileHover={{ y: -6 }}
                className="p-3 bg-white rounded-lg shadow-sm"
              >
                <div className="text-sm text-gray-500">Revenue</div>
                <div className="text-xl font-semibold">₹ 1.2T</div>
              </motion.div>
              <motion.div
                whileHover={{ y: -6 }}
                className="p-3 bg-white rounded-lg shadow-sm"
              >
                <div className="text-sm text-gray-500">Employees</div>
                <div className="text-xl font-semibold">2,50,000</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-indigo-100 to-sky-50 flex items-center justify-center overflow-hidden shadow-lg">
              {/* Decorative abstract shapes */}
              <div className="relative overflow-hidden shadow-2xl rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=900&q=80"
                  alt="Reliance Future Vision"
                  className="object-cover w-full h-[400px]"
                />
                <div className="mb-2 text-lg font-bold text-center text-gray-600">
                  From digital services to consumer products — curated for India.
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
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              >
                <circle cx="120" cy="120" r="120" fill="url(#g1)" />
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#7c3aed" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </motion.svg>




              <div className="absolute transform -right-8 bottom-6 rotate-6">
                <div className="w-48 p-3 bg-white border border-gray-100 shadow-md rounded-xl">
                  <div className="text-xs text-gray-500">Featured</div>
                  <div className="mt-1 font-medium">JioFiber — Home Broadband</div>
                  <div className="mt-2 text-sm text-gray-500">
                    Unlimited plans with seamless streaming.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
