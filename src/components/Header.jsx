import React, { useState } from 'react';
import logoImg from '../assets/image/logo.jpeg';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProfilePopup from './ProfilePopup';

const navVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const mobileDrawerVariants = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 130 },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.3 },
  },
};

const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const user = {
    name: 'Rohit Kushwaha',
    email: 'rk6109744@gmail.com',
    image: 'https://via.placeholder.com/150',
  };

  const navItems = ['Home', 'About', 'Contact'];

  return (
    <>
      {/* Header */}
      <motion.header
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className="bg-white shadow-md px-4 sm:px-8 py-4 fixed w-full z-50"
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.img
              src={logoImg}
              alt="Logo"
              className="w-12 h-12 object-cover rounded-full shadow-md"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.div key={item} whileHover={{ scale: 1.05 }}>
                <Link
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-blue-900 text-lg font-medium hover:text-blue-600 transition-all"
                >
                  {item}
                </Link>
              </motion.div>
            ))}

            {/* Profile */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => setShowProfile(true)}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500 group-hover:shadow-md transition">
                <img src={user.image} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <span className="text-blue-900 font-medium group-hover:text-blue-600">{user.name}</span>
            </motion.div>

            {/* Logout */}
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="#"
                className="bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 font-semibold px-3 py-1 rounded-lg shadow hover:brightness-105"
              >
                Logout
              </Link>
            </motion.div>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsDrawerOpen(true)} className="md:hidden text-blue-900">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black bg-opacity-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="fixed top-0 left-0 w-64 h-full bg-white shadow-xl p-6 space-y-6 z-50"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={mobileDrawerVariants}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center mb-4">
                <img src={logoImg} alt="Logo" className="w-10 h-10 object-cover rounded-full" />
                <button onClick={() => setIsDrawerOpen(false)}>
                  <X className="w-6 h-6 text-blue-900" />
                </button>
              </div>

              {/* Links */}
              {navItems.map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  onClick={() => setIsDrawerOpen(false)}
                  className="block text-blue-900 text-lg font-medium hover:text-blue-600"
                >
                  {item}
                </Link>
              ))}

              {/* Mobile Profile */}
              <div
                className="flex items-center space-x-2 cursor-pointer mt-6"
                onClick={() => {
                  setShowProfile(true);
                  setIsDrawerOpen(false);
                }}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500">
                  <img src={user.image} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <span className="text-blue-900 font-medium">{user.name}</span>
              </div>

              {/* Logout Button */}
              <Link
                to="#"
                className="inline-block mt-4 bg-gradient-to-r from-yellow-400 to-yellow-300 text-blue-900 font-semibold px-4 py-2 rounded-lg shadow hover:brightness-105"
              >
                Logout
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Popup */}
      {showProfile && (
        <ProfilePopup user={user} onClose={() => setShowProfile(false)} />
      )}
    </>
  );
};

export default Header;
