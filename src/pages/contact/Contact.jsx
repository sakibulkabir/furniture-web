import React from 'react';
import { motion } from 'framer-motion';
import contactBgImg from "../../assets/contact-background.jpg";
import Materials from '../home/Materials';
import Testimonials from '../home/Testimonials';

const Contact = () => {
  return (
    <section className="relative">
      {/* Banner */}
      <div
        className="relative w-full h-[400px] md:h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${contactBgImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div> {/* Overlay */}
        <motion.div
          className="relative z-10 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Contact
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200">
            Have questions or need assistance? We are here to help.
          </p>
        </motion.div>
      </div>

      {/* Contact Form */}
      <motion.div
        className="max-w-4xl mx-auto my-16 p-8 bg-white dark:bg-gray-900 rounded-lg shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Get in Touch
        </h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-md focus:ring-2 focus:ring-primary outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-md focus:ring-2 focus:ring-primary outline-none"
          />
          <input
            type="text"
            placeholder="Subject"
            className="p-3 border rounded-md focus:ring-2 focus:ring-primary outline-none md:col-span-2"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-3 border rounded-md focus:ring-2 focus:ring-primary outline-none md:col-span-2"
          ></textarea>
          <button
            type="submit"
            className="md:col-span-2 bg-primary text-white py-3 rounded-md font-bold text-lg hover:bg-secondary transition-all"
          >
            Send Message
          </button>
        </form>
      </motion.div>

      {/* Materials Section */}
      <motion.div
        className="mt-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <Materials />
      </motion.div>

      {/* Testimonials Section */}
      <motion.div
        className="mt-24 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <Testimonials />
      </motion.div>
    </section>
  );
};

export default Contact;
