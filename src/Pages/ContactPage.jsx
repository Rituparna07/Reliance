import React from "react";
import { FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const ContactPage = () => {
  return (
    <section id="contact" className="py-10 contact-section ">
      <div className="container px-6 mx-auto">
        <div className="text-4xl font-bold text-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              CONTACT US
            </motion.h2>
           
            <motion.p
              className="mt-2 mb-6 text-base text-gray-600 "
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              Ready to get started? Get in touch with us today.
            </motion.p>

  </div>
        <div className="flex flex-col gap-12 contact-content md:flex-row">
          
          {/* Contact Info */}
          
 <div>
            <div className="space-y-4 contact-details">
              <motion.div
                className="flex items-start gap-4 contact-item"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0}
                variants={fadeUp}
              >
                <FaEnvelope className="mt-1 text-2xl text-blue-500" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p>info@reliancecapitals.in</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 contact-item"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                variants={fadeUp}
              >
                <FaPhoneAlt className="mt-1 text-2xl text-blue-500" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>180030011111</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4 contact-item"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={2}
                variants={fadeUp}
              >
                <FaGlobe className="mt-1 text-2xl text-blue-500" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>
                     “6 th Floor, Reliance Centre, off, Western Express Hwy, Santacruz East
                    <br />
                    Mumbai, Maharashtra 400055
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            className="flex-1 contact-form"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={3}
          >
            <form className="flex flex-col gap-4 p-6 bg-white shadow-lg form rounded-xl">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md form-input focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md form-input focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md form-input focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-3 text-white transition bg-blue-500 rounded-md btn btn-primary hover:bg-blue-600"
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactPage;
