import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Services() {
  const services = [
    { title: 'Asset Management', desc: 'Mutual funds, PMS, ETFs and institutional strategies.' },
    { title: 'Insurance', desc: 'Life, Health and Group insurance solutions.' },
    { title: 'Wealth Advisory', desc: 'Financial planning, tax-aware strategies and family office.' },
    { title: 'Business Banking', desc: 'Corporate lending, payments and trade services.' },
  ];

  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-indigo-100 to-sky-50">
      <div className="max-w-6xl px-6 mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center">Our Services</h1>
          <p className="mt-2 text-center text-slate-600">Full-stack financial services for retail and corporate clients.</p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="p-6 bg-white border shadow-sm cursor-pointer rounded-xl"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97, backgroundColor: '#e0f2fe' }} // subtle click effect
            >
              <div className="text-sm text-slate-500">Service</div>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              <div className="mt-4">
                <a href="#" className="inline-flex items-center gap-2 font-medium text-blue-700">
                  Learn more <ChevronRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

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
            <div className="text-sm opacity-90">Institutional Grade</div>
            <div className="mt-3 text-lg font-bold">Research & Insights</div>
            <div className="mt-2 text-sm opacity-90">Proprietary models and analyst coverage to power investment decisions.</div>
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
            <div className="text-sm text-slate-500">Digital-first</div>
            <div className="mt-3 text-lg font-bold">Seamless Onboarding</div>
            <div className="mt-2 text-sm text-slate-600">KYC, digital signatures and portfolio dashboards in one flow.</div>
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
            <div className="text-sm text-slate-500">Risk Managed</div>
            <div className="mt-3 text-lg font-bold">Tailored Solutions</div>
            <div className="mt-2 text-sm text-slate-600">Customized mandates, risk budgets and reporting for each client.</div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
