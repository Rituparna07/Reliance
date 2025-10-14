// src/App.js
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import OurservicesPage from "./Pages/OurservicesPage";
import AboutusPage from "./Pages/AboutusPage";
import Solution from "./Pages/Solution";
import ContactPage from "./Pages/ContactPage";
import ApplyPage from "./Pages/ApplyPage";
import ApplyNow from "./Pages/ApplyPage";

// ✅ Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// ✅ Scroll fade animation wrapper
const ScrollFadeUp = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, delay, ease: "easeOut" },
      });
    } else {
      controls.start({
        opacity: 0,
        y: 50,
        transition: { duration: 0.6, ease: "easeIn" },
      });
    }
  }, [inView, controls, delay]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={controls}>
      {children}
    </motion.div>
  );
};

// ✅ Home Page wrapper with scroll-to-section logic
function HomeWrapper() {
  const location = useLocation();
  const section = location.state?.section;

  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) {
        setTimeout(() => {
          const headerOffset = 80; // header height
          const elementPosition = el.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }, 500);
      }
    }
  }, [section]);

  return (
    <>
      <ScrollFadeUp delay={0}>
        <section id="home" className="scroll-mt-20">
          <Home />
        </section>
      </ScrollFadeUp>
        <ScrollFadeUp delay={0.2}>
        <section id="apply" className="scroll-mt-20">
          <ApplyNow />
        </section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.2}>
        <section id="aboutus" className="scroll-mt-20">
          <AboutusPage />
        </section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.4}>
        <section id="services" className="scroll-mt-20">
          <OurservicesPage />
        </section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.6}>
        <section id="solution" className="scroll-mt-20">
          <Solution />
        </section>
      </ScrollFadeUp>

      <ScrollFadeUp delay={0.8}>
        <section id="contact" className="scroll-mt-20">
          <ContactPage />
        </section>
      </ScrollFadeUp>
    </>
  );
}

// ✅ Main App
function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<HomeWrapper />} />
        <Route path="/apply" element={<ApplyPage />} /> {/* Separate Apply Page */}
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
