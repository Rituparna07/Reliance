import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaCogs, FaChartLine } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
  }),
};

const solutions = [
  {
    icon: <FaRocket className="text-4xl text-white" />,
    title: "Fast Deployment",
    desc: "Launch your projects quickly with our optimized workflows.",
    color: "from-pink-500 to-orange-400",
  },
  {
    icon: <FaCogs className="text-4xl text-white" />,
    title: "Custom Integrations",
    desc: "Seamlessly integrate with your existing systems and tools.",
    color: "from-green-400 to-blue-500",
  },
  {
    icon: <FaChartLine className="text-4xl text-white" />,
    title: "Performance Analytics",
    desc: "Monitor and analyze your data to make smarter decisions.",
    color: "from-purple-500 to-indigo-500",
  },
];

const SolutionsPage = () => {
  return (
    <section className="relative py-24 overflow-hidden solutions-page bg-gray-50">
      {/* Decorative Background Circles */}
      <div className="absolute bg-pink-200 rounded-full -top-32 -left-32 w-96 h-96 opacity-20 animate-pulse"></div>
      <div className="absolute bg-blue-200 rounded-full -bottom-32 -right-32 w-96 h-96 opacity-20 animate-pulse"></div>

      <div className="container relative z-10 px-6 mx-auto">
        {/* Hero Section */}
        <motion.div
          className="mb-20 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            Innovative Solutions
          </h2>
          <p className="max-w-2xl mx-auto text-base text-gray-600">
            We craft modern, efficient, and scalable solutions to take your
            business to the next level.
          </p>
        </motion.div>

        {/* Overlapping Solution Cards */}
        <div className="grid gap-12 -mt-12 md:grid-cols-3">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className={`relative group rounded-3xl p-10 shadow-2xl text-white bg-gradient-to-br ${solution.color} transform hover:-translate-y-4 transition-transform duration-500`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              variants={fadeInUp}
            >
              <div className="mb-6 icon">{solution.icon}</div>
              <h3 className="mb-3 text-2xl font-bold">{solution.title}</h3>
              <p className="text-white">{solution.desc}</p>
              {/* Decorative Gradient Overlay */}
              <div className="absolute w-24 h-24 bg-white rounded-full pointer-events-none -bottom-6 -right-6 opacity-10 blur-3xl"></div>
            </motion.div>
          ))}
        </div>

        {/* Image + Text Section */}
        <motion.div
          className="flex flex-col items-center gap-12 mt-32 md:flex-row"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="flex-1">
            <img
              src="https://www.relakhs.com/wp-content/uploads/2023/05/Reliance-Home-Finance-NCDs-_-Latest-Public-Issue-Details.jpg"
              alt="Modern Solutions"
              className="transition-transform duration-500 shadow-2xl rounded-3xl hover:scale-105"
            />
          </div>
          <div className="flex-1">
            <h3 className="mb-6 text-4xl font-bold text-gray-900">
              Transform Your Business
            </h3>
            <p className="mb-6 text-lg text-gray-700">
              Our solutions are tailored to meet your unique challenges. With
              cutting-edge technology and expert guidance, we ensure that your
              business thrives in a competitive environment.
            </p>
            <button className="px-6 py-3 text-white transition-opacity shadow-lg bg-gradient-to-r from-pink-500 to-orange-400 rounded-xl hover:opacity-90">
              Explore More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsPage;
