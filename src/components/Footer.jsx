import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const fadeIn = (direction = "up", delay = 0.2) => {
  const distance = 50;
  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const value = direction === "left" || direction === "up" ? distance : -distance;

  return {
    hidden: { opacity: 0, [axis]: value },
    visible: {
      opacity: 1,
      [axis]: 0,
      transition: {
        delay,
        duration: 0.8,
        ease: "easeInOut",
      },
    },
  };
};

const Footer = () => {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn("up", 0.1)}
      className="bg-blue-900 text-white pt-10 pb-6 mt-1"
    >
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* College Info */}
        <motion.div variants={fadeIn("up", 0.2)}>
          <h2 className="text-xl font-bold mb-3">MPCT College</h2>
          <p className="text-sm">
            Madhyanchal Professional College of Technology, Gwalior — Empowering students with quality education and innovation.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeIn("up", 0.3)}>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About MPCT</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </motion.div>

        {/* Student Services */}
        <motion.div variants={fadeIn("up", 0.4)}>
          <h3 className="text-lg font-semibold mb-2">Student Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Library</a></li>
            <li><a href="#" className="hover:underline">Placement Cell</a></li>
            <li><a href="#" className="hover:underline">Alumni</a></li>
            <li><a href="#" className="hover:underline">Clubs & Activities</a></li>
          </ul>
        </motion.div>

        {/* Help & Support */}
        <motion.div variants={fadeIn("up", 0.5)}>
          <h3 className="text-lg font-semibold mb-2">Help & Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="#" className="hover:underline">Contact Support</a></li>
          </ul>
        </motion.div>
      </div>

      <motion.hr
        className="my-6 border-blue-700"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      <motion.div
        className="text-center text-sm text-blue-300"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn("up", 0.2)}
      >
        © {new Date().getFullYear()} MPCT College, Gwalior. All rights reserved.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
