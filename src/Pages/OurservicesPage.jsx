import React from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Car,
  GraduationCap,
  Briefcase,
  User,
  Rocket,
  ChevronRight,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Home Loan',
      desc: "The family can't fit anymore. Change their lives with a nice new and modern home.",
      icon: <Home size={36} className="text-blue-600" />,
    },
    {
      title: 'Vehicle Loan',
      desc: "It's time to change that old rust bucket you're currently driving. Apply for a vehicle loan.",
      icon: <Car size={36} className="text-cyan-600" />,
    },
    {
      title: 'Education Loan',
      desc: "Have you decided to invest in your education and can't afford the costs?",
      icon: <GraduationCap size={36} className="text-indigo-600" />,
    },
    {
      title: 'Business Loan',
      desc: "Do you want to buy a bicycle, that all new smartphone or even an awesome laptop?",
      icon: <Briefcase size={36} className="text-emerald-600" />,
    },
    {
      title: 'Personal Loan',
      desc: "The target of these projects is to keep the speculation network very much educated about...",
      icon: <User size={36} className="text-violet-600" />,
    },
    {
      title: 'StartUp Loan',
      desc: "Nowadays everyone has a business idea but doesn't have the resources to make it a reality.",
      icon: <Rocket size={36} className="text-rose-600" />,
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-indigo-100 to-sky-50">
      <div className="max-w-6xl px-6 mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-800">Our Loan Services</h1>
          <p className="mt-2 text-slate-600">
            Choose the right loan to achieve your personal and business goals.
          </p>
        </header>

        {/* Loan Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 bg-white border shadow-sm cursor-pointer rounded-xl"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97, backgroundColor: '#e0f2fe' }}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">Loan Type</div>
                {s.icon}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 font-medium text-blue-700"
                >
                  Apply Now <ChevronRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlight Section */}
        <section className="grid grid-cols-1 gap-6 mt-12 md:grid-cols-3">
          <motion.div
            className="p-6 text-white shadow-lg cursor-pointer bg-gradient-to-br from-blue-700 to-cyan-500 rounded-xl"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97, backgroundColor: '#3b82f6' }}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-sm opacity-90">Trusted Network</div>
            <div className="mt-3 text-lg font-bold">Quick Approval</div>
            <div className="mt-2 text-sm opacity-90">
              Get your loan approved faster with our efficient digital system.
            </div>
          </motion.div>

          <motion.div
            className="p-6 bg-white border shadow-sm cursor-pointer rounded-xl"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97, backgroundColor: '#e0f2fe' }}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-sm text-slate-500">Easy Process</div>
            <div className="mt-3 text-lg font-bold">100% Digital</div>
            <div className="mt-2 text-sm text-slate-600">
              Apply, upload documents, and track your loan online with ease.
            </div>
          </motion.div>

          <motion.div
            className="p-6 bg-white border shadow-sm cursor-pointer rounded-xl"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97, backgroundColor: '#e0f2fe' }}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-sm text-slate-500">Flexible Repayment</div>
            <div className="mt-3 text-lg font-bold">Tailored EMI Plans</div>
            <div className="mt-2 text-sm text-slate-600">
              Choose repayment plans that fit your financial situation.
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
