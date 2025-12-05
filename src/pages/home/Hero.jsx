import React, { useContext } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import bannerImg from "../../assets/banner.png";
import { FaSearch } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";
import { BsMoon, BsSun } from "react-icons/bs";
import TooltipButton from "../../components/TooltipButton";

const Hero = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  // Framer animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const subtlePop = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: "easeOut" } },
  };

  return (
    <section
      className="relative h-screen bg-cover bg-center text-white overflow-hidden"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      {/* Background slow zoom layer */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 transform-gpu"
        initial={{ scale: 1 }}
        animate={{ scale: 1.06 }}
        transition={{ duration: 12, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        style={{ filter: "brightness(0.85)" }}
      />

      {/* subtle overlay for depth */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Main content wrapper with perspective for 3D */}
      <div className="relative z-30 flex items-start justify-center h-full">
        <motion.div
          className="w-full md:w-2/3 lg:w-1/2 px-4 pt-28 md:pt-48 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tilt wrapper - entire content gets 3D tilt */}
          <Tilt
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={900}
            transitionSpeed={400}
            scale={1.02}
            glareEnable={true}
            glareMaxOpacity={0.08}
            className="mx-auto rounded-2xl"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="relative px-6 py-10 rounded-2xl"
              variants={subtlePop}
              style={{
                // small translucent glass so underlying bg shows with depth
                background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(0,0,0,0.06))",
                backdropFilter: "saturate(120%) blur(6px)",
              }}
            >
              {/* Heading (has deeper z-index so it 'pops' more) */}
              <motion.h1
                className="text-4xl lg:text-6xl lg:leading-tight leading-snug font-medium"
                variants={fadeUp}
                style={{ transform: "translateZ(40px)" }}
              >
                Make your interior more minimalistic & modern
              </motion.h1>

              {/* Paragraph */}
              <motion.p
                className="text-xl lg:w-1/2 mx-auto mt-4"
                variants={fadeUp}
                transition={{ duration: 0.7, delay: 0.12 }}
                style={{ transform: "translateZ(30px)" }}
              >
                Turn your room with panto into a lot more minimalist and modern with ease and speed
              </motion.p>

              {/* Search field with icon */}
              <motion.div
                className="relative inline-block z-10 mt-8"
                variants={fadeUp}
                transition={{ duration: 0.7, delay: 0.22 }}
                style={{ transform: "translateZ(60px)" }}
              >
                <input
                  type="text"
                  placeholder="Search furniture"
                  className="w-full md:w-80 px-6 py-2 bg-white/25 rounded-full border border-gray-300 text-white focus:outline-none"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-primary rounded-full cursor-pointer shadow-lg">
                  <FaSearch className="text-white" />
                </div>
              </motion.div>
            </motion.div>
          </Tilt>
        </motion.div>
      </div>

      {/* Overlay with small bottom blur effect (keeps original look) */}
      <div className="absolute inset-x-0 -mb-2 bottom-0 h-3/4 bg-gradient-to-t from-white via-transparent to-transparent blur-sm" />

      {/* Tooltip buttons placed with slight 3D depth (keeps original positions) */}
      <div className="hidden xl:block">
        <motion.div
          className="absolute bottom-40 left-24"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{ transform: "translateZ(20px)" }}
        >
          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} perspective={600} scale={1.01} transitionSpeed={300}>
            <TooltipButton position="bottom" />
          </Tilt>
        </motion.div>

        <motion.div
          className="absolute bottom-52 left-96"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          style={{ transform: "translateZ(10px)" }}
        >
          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} perspective={600} scale={1.01} transitionSpeed={300}>
            <TooltipButton position="bottom" />
          </Tilt>
        </motion.div>

        <motion.div
          className="absolute bottom-24 right-[820px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{ transform: "translateZ(15px)" }}
        >
          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} perspective={600} scale={1.01} transitionSpeed={300}>
            <TooltipButton position="bottom" />
          </Tilt>
        </motion.div>
      </div>

      {/* Dark / Light mode toggle with a little depth and hover scale */}
      <motion.button
        onClick={toggleTheme}
        className="absolute bottom-16 right-16 z-40 focus:outline-none font-bold text-lg bg-black text-white p-5 rounded-full shadow-2xl"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        style={{ transform: "translateZ(70px)" }}
      >
        {isDarkMode ? <BsSun className="text-yellow-300" /> : <BsMoon />}
      </motion.button>
    </section>
  );
};

export default Hero;
