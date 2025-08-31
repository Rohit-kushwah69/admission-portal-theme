import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, BookOpen, Users } from 'lucide-react';
import HomelogoImg from "/src/assets/image/home.jpg";
import BtechImg from "/src/assets/image/btech.jpg";
import McaImg from "/src/assets/image/mca.jpg";
import MbaImg from "/src/assets/image/mba.jpg";

const fadeIn = (direction = "up", delay = 0.2) => {
  const distance = 100;
  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const value = direction === "left" || direction === "up" ? distance : -distance;

  return {
    hidden: { opacity: 0, [axis]: value, scale: 0.9 },
    visible: {
      opacity: 1,
      [axis]: 0,
      scale: 1,
      transition: {
        delay,
        duration: 1,
        ease: "easeInOut",
      },
    },
  };
};

const Home = () => {
  const icons = [<Award size={34} />, <BookOpen size={34} />, <Users size={34} />];

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#1e3a8a] via-[#4f46e5] to-[#7c3aed] text-white py-32 px-6 overflow-hidden">
        <motion.div
          className="absolute w-[650px] h-[650px] bg-fuchsia-400 opacity-10 blur-[130px] rounded-full top-[-200px] right-[-200px] -z-10"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ repeat: Infinity, duration: 16 }}
        />
        <motion.div
          className="absolute w-[750px] h-[750px] bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-indigo-700 opacity-20 blur-[190px] rounded-full top-[-200px] left-[-200px] -z-10"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 20 }}
        />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn("left", 0.1)}
            className="space-y-8"
          >
            <h1 className="text-6xl font-extrabold leading-tight tracking-tight">
              <span className="text-yellow-400">MPCT</span>: Your Future Starts Here
            </h1>
            <p className="text-xl text-gray-100 max-w-lg">
              Join the pioneers in innovation and leadership. Discover what excellence feels like — only at MPCT.
            </p>
            <Link
              to="/register"
              className="inline-block bg-yellow-400 text-gray-900 px-10 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-300 transition-all duration-300"
            >
              Get Started
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn("right", 0.3)}

            transition={{ type: "spring", stiffness: 80 }}
            className="w-full"
          >
            <img
              src={HomelogoImg}
              alt="MPCT Campus"
              className="rounded"
            />
          </motion.div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="py-24 px-6 bg-gray-50 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn("up", 0.2)}
        >
          <h2 className="text-5xl font-bold text-indigo-900 mb-3">Welcome to MPCT</h2>
          <p className="text-xl text-gray-700">Maharana Pratap College of Technology, Gwalior</p>
          <p className="italic text-indigo-600 font-semibold mt-4">"Where excellence becomes a lifestyle."</p>
        </motion.div>
      </section>

      {/* INFO CARDS */}
      <section className="bg-white px-6 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {["Future-Driven Programs", "World-Class Faculty", "Career Launchpad"].map((title, i) => (
            <motion.div
              key={i}
              className="bg-white border border-gray-200 p-10 rounded-[2rem] shadow-xl hover:shadow-2xl transition-transform hover:scale-105 text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn("up", 0.2 * i)}
            >
              <div className="text-indigo-700 mb-5 flex justify-center">{icons[i]}</div>
              <h3 className="text-2xl font-bold mb-2 text-indigo-900">{title}</h3>
              <p className="text-gray-600 text-base">
                MPCT crafts industry-ready graduates by blending creativity, skill-building, and global exposure.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="px-6 md:px-20 pb-28">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-indigo-900">Explore Our Courses</h2>
          <p className="text-gray-500 mt-3">Empowering passions. Shaping futures.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              title: "B.Tech",
              desc: "Innovative engineering degree for future builders, creators, and change-makers.",
              img: BtechImg,
            },
            {
              title: "BCA",
              desc: "Learn programming, web dev, databases, and more in our hands-on tech program.",
              img: McaImg,
            },
            {
              title: "MCA",
              desc: "Advance with a master's in application development, AI, and modern software systems.",
              img: MbaImg,
            },
          ].map((course, i) => (
            <motion.div
              key={i}
              className="rounded-[2rem] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-transform hover:scale-105"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn("up", 0.2 * i)}
            >
              <img src={course.img} alt={course.title} className="w-full h-56 object-cover" />
              <div className="p-6 text-center">
                <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  Most Popular
                </span>
                <h3 className="text-2xl font-bold text-indigo-900">{course.title}</h3>
                <p className="text-gray-600 mt-2 text-base">{course.desc}</p>
                <Link
                  to="/register"
                  className="mt-5 inline-block bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition-all"
                >
                  Register Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-tr from-indigo-900 to-purple-800 text-white py-24 text-center px-6">
        <motion.h2
          className="text-5xl font-extrabold mb-5"
          initial="hidden"
          whileInView="visible"
          variants={fadeIn("up", 0.1)}
        >
          Begin Your Transformation
        </motion.h2>
        <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Let MPCT be your launchpad to leadership, innovation, and success.
        </p>
        <Link
          to="/register"
          className="inline-block bg-yellow-400 text-indigo-900 font-bold px-10 py-3 rounded-full hover:bg-yellow-300 transition-all duration-300"
        >
          Apply Today
        </Link>
      </section>

    </main>
  );
};

export default Home;
