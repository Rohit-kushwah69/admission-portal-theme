import React from 'react';
import { motion } from 'framer-motion';
import loginImage from '../assets/image/login.png';

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const formVariants = {
  hidden: { x: 50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const Login = () => {
  return (
    <section className="pt-10  min-h-screen flex items-center justify-center">
      <motion.div
        className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Left Side Image */}
        <motion.div
          className="hidden md:block bg-blue-100"
          variants={imageVariants}
        >
          <img
            src={loginImage}
            alt="Login"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Side Form */}
        <motion.div
          className="p-10 md:p-14 bg-white"
          variants={formVariants}
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">
            Welcome Back
          </h2>

          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-2 rounded-lg hover:from-blue-700 hover:to-blue-600 transition font-semibold shadow-md"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-6">
            Don&apos;t have an account?{' '}
            <a href="/register" className="text-blue-600 font-medium hover:underline">
              Register
            </a>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Login;
