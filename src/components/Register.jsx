import React from 'react';
import { motion } from 'framer-motion';
import Register_2removebg from '../assets/image/register_2-removebg.png';
import Registerbackground2 from '../assets/image/registerbackground2.jpg';

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.2,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};
const floatAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const Register = () => {
  return (
    <section className="pt-20 p-5 relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-white">
      <motion.div
        variants={containerVariant}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl  backdrop-blur-lg shadow-2xl rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        {/* Left Floating Image */}
        <motion.div
          className="hidden md:flex items-center justify-center"
          variants={itemVariant}
          {...floatAnimation}
        >
          <img
            src={Register_2removebg}
            alt="Register"
            className="w-full h-full object-contain p-10 drop-shadow-2xl"
          />
        </motion.div>

        {/* Right Form */}
        <motion.div
          className="px-5 py-6 md:px-6 md:py-6 w-full max-w-md mx-auto"
          variants={itemVariant}
        >
          <motion.h2
            className="text-2xl font-bold mb-4 text-center text-blue-800"
            variants={itemVariant}
          >
            Create an Account
          </motion.h2>

          <motion.form className="space-y-4" variants={containerVariant}>
            {[
              { label: 'Full Name', type: 'text', placeholder: 'John Doe' },
              { label: 'Email', type: 'email', placeholder: 'you@example.com' },
              { label: 'Password', type: 'password', placeholder: '••••••••' },
              { label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
            ].map((field, index) => (
              <motion.div key={index} variants={itemVariant}>
                <label className="block text-gray-700 text-sm font-medium mb-1">{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 text-sm border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </motion.div>
            ))}

            {/* Upload Image */}
            <motion.div variants={itemVariant}>
              <label className="block text-gray-700 text-sm font-medium mb-1">Upload Profile Image</label>
              <input
                type="file"
                accept="image/*"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white shadow-sm"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              variants={itemVariant}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 15px #3b82f6',
              }}
              whileTap={{ scale: 0.96 }}
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2.5 rounded-xl shadow-lg font-semibold text-base hover:from-blue-700 hover:to-indigo-600 transition-all"
            >
              Register
            </motion.button>
          </motion.form>

          <motion.p
            className="text-xs text-center text-gray-600 mt-4"
            variants={itemVariant}
          >
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 hover:underline font-medium">
              Login
            </a>
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Register;
