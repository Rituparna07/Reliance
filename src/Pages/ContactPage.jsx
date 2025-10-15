import React from "react";
import { FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

// Parent container animation (stagger children)
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Child fadeUp animation
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ContactPage = () => {
  return (
    <div className="py-6 bg-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <h1 className="font-serif text-3xl font-bold md:text-4xl">Contact Us</h1>
        <p className="mt-3 mb-6 text-sm font-thin text-gray-600">
          Have questions or need help? We’re here to assist you.
        </p>
      </motion.div>

      {/* Get In Touch Section */}
      <motion.div
        className="py-10 bg-gray-50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid max-w-5xl grid-cols-1 gap-8 px-4 mx-auto md:grid-cols-3">
          {[FaGlobe, FaPhoneAlt, FaEnvelope].map((Icon, i) => (
            <motion.div
              key={i}
              className="p-6 text-center bg-white border rounded-md shadow cursor-pointer"
              variants={fadeUp}
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(0,0,0,0.2)" }}
            >
              <div className="flex items-center justify-center mx-auto mb-4 text-2xl text-white bg-blue-700 rounded-full w-14 h-14">
                <Icon />
              </div>

              {i === 0 && (
                <p className="text-gray-700">
                6th Floor, Reliance Finance, off Western Express Hwy, Santacruz East Mumbai, Maharashtra 400055
                </p>
              )}

              {i === 1 && (
                <>
                  <p className="font-semibold text-gray-900">Support 24/7</p>
                  <a
                    href="tel:+918282838499"
                    className="inline-block mt-1 text-blue-600 hover:underline"
                  >
                    +91 8282838499
                  </a>
                </>
              )}

              {i === 2 && (
                <>
                  <p className="font-semibold text-gray-900">Business Query</p>
                  <a
                    href=""
                    className="inline-block mt-1 text-blue-600 hover:underline"
                  >
                    info@reliancefinance.in
                  </a>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
