import React from 'react';
import { motion } from 'framer-motion';
import DirectorImg from '../../assets/image/director.JPG'
import ComputerlabIMg from '../../assets/image/Computerlab.JPG'


// Animation Variants
const fadeIn = (direction = 'up', delay = 0) => {
    return {
        hidden: {
            opacity: 0,
            y: direction === 'up' ? 40 : 0,
            x: direction === 'left' ? -40 : direction === 'right' ? 40 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
                delay,
                duration: 0.7,
                ease: 'easeOut',
            },
        },
    };
};

const About = () => {
    return (
        <div className="pt-18 bg-gradient-to-b from-white via-blue-50 to-blue-100 text-gray-800 min-h-screen">

            {/* Hero Section */}
            <motion.section
                initial="hidden"
                animate="visible"
                variants={fadeIn('up', 0)}
                className="text-center px-4 md:px-24 py-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white"
            >
                <motion.h1 variants={fadeIn('up', 0.2)} className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                    Welcome to Pratap Vahini Group
                </motion.h1>
                <motion.p variants={fadeIn('up', 0.4)} className="text-lg md:text-xl max-w-3xl mx-auto text-blue-100">
                    Empowering minds, transforming futures. Driven by excellence, integrity, and innovation since 1995.
                </motion.p>
            </motion.section>

            {/* Legacy Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn('up', 0)}
                className="px-6 md:px-24 py-16"
            >
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-lg transition-transform duration-300"
                >
                    <motion.h2 variants={fadeIn('up', 0.2)} className="text-3xl font-bold text-blue-900 mb-4">
                        Our Legacy
                    </motion.h2>
                    <motion.p variants={fadeIn('up', 0.3)} className="text-lg leading-relaxed">
                        Founded in 1995 under the leadership of Lt. Shri Ram Singh Dhakre, our society has established top-tier institutions including Engineering, Dental, Nursing, and Allied Health colleges, alongside a 100-bed hospital.
                    </motion.p>
                    <motion.p variants={fadeIn('up', 0.5)} className="mt-4 text-lg leading-relaxed">
                        Our mission is not just education but social reform — adopting rural villages, offering clean water, free health camps, and more.
                    </motion.p>
                </motion.div>
            </motion.section>

            {/* Principal's Message */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="px-6 md:px-24 py-16 grid md:grid-cols-2 gap-12 items-center"
            >
                <motion.img
                    variants={fadeIn('left', 0)}
                    src={DirectorImg}
                    alt="Principal"
                    className="rounded-3xl shadow-xl object-cover w-full h-80"
                    whileHover={{ scale: 1.01 }}
                />
                <motion.div variants={fadeIn('right', 0.2)} className="bg-white/90 p-8 rounded-3xl shadow-xl">
                    <h2 className="text-3xl font-bold text-purple-700 mb-4">Message from the Principal</h2>
                    <p className="text-lg text-gray-700">
                        We aim to educate and inspire — cultivating not just skillful professionals, but compassionate leaders who will shape tomorrow’s world.
                    </p>
                    <p className="mt-4 font-semibold text-blue-800">— Dr. Sanjay Gomatha</p>
                </motion.div>
            </motion.section>

            {/* Computer Center Section */}
            <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="px-6 md:px-24 py-16 grid md:grid-cols-2 gap-12 items-center"
            >
                <motion.div
                    variants={fadeIn('left', 0)}
                    className="bg-white/90 p-8 rounded-3xl shadow-xl order-2 md:order-1"
                >
                    <h2 className="text-3xl font-bold text-blue-800 mb-4">Computer Center</h2>
                    <p className="text-lg text-gray-700">
                        Equipped with 100+ high-speed systems, modern licensed software, and uninterrupted power supply, our labs offer a real-world working environment.
                    </p>
                    <p className="mt-2 text-lg text-gray-700">
                        Available beyond class hours — empowering all students with practical knowledge.
                    </p>
                </motion.div>
                <motion.img
                    variants={fadeIn('right', 0.2)}
                    src={ComputerlabIMg}
                    alt="Computer Lab"
                    className="rounded-3xl shadow-xl object-cover w-full h-80 order-1 md:order-2"
                    whileHover={{ scale: 1.03 }}
                />
            </motion.section>
        </div>
    );
};

export default About;
