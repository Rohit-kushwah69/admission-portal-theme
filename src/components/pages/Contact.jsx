import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaUser } from 'react-icons/fa';

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.3,
            delayChildren: 0.3,
        },
    },
};

const fadeSlide = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const Contact = () => {
    return (
        <section className="min-h-screen px-4 py-24 bg-gradient-to-br from-[#e0e7ff] to-[#fdfbff] flex items-center justify-center">
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden"
            >
                {/* Left: Contact Form */}
                <motion.div variants={fadeSlide} className="p-10 space-y-8">
                    <h2 className="text-4xl font-extrabold text-indigo-800 text-center drop-shadow">Contact Us</h2>
                    <p className="text-center text-gray-600">Let us know how we can assist you today.</p>

                    <motion.form className="space-y-6" variants={container}>
                        {/* Name */}
                        <motion.div variants={fadeSlide} className="relative">
                            <FaUser className="absolute left-3 top-3.5 text-indigo-500" />
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="pl-10 w-full py-3 rounded-xl border border-gray-300 bg-white/70 shadow focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all"
                            />
                        </motion.div>

                        {/* Email */}
                        <motion.div variants={fadeSlide} className="relative">
                            <FaEnvelope className="absolute left-3 top-3.5 text-indigo-500" />
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="pl-10 w-full py-3 rounded-xl border border-gray-300 bg-white/70 shadow focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all"
                            />
                        </motion.div>

                        {/* Phone */}
                        <motion.div variants={fadeSlide} className="relative">
                            <FaPhoneAlt className="absolute left-3 top-3.5 text-indigo-500" />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="pl-10 w-full py-3 rounded-xl border border-gray-300 bg-white/70 shadow focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all"
                            />
                        </motion.div>

                        {/* Message */}
                        <motion.div variants={fadeSlide}>
                            <textarea
                                rows="4"
                                placeholder="Your Message"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/70 shadow focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all resize-none"
                            ></textarea>
                        </motion.div>

                        {/* Button */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-3 rounded-xl font-bold text-lg shadow-md hover:from-indigo-700 hover:to-purple-600 transition-all"
                        >
                            🚀 Send Message
                        </motion.button>
                    </motion.form>
                </motion.div>

                {/* Right: Map */}
                <motion.div
                    variants={fadeSlide}
                    className="w-full h-[400px] md:h-full"
                >
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d582.7682898338855!2d78.17321385787625!3d26.18480850292086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1751583736392!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        className="w-full h-full border-0 rounded-br-3xl md:rounded-tr-none rounded-tr-3xl"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Contact;
