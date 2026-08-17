import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

const DemoCTA = () => {
  const listItems = [
    "Personalized session tailored to your child's needs",
    "Introduction to our teaching methodology",
    "Initial assessment of current knowledge level",
    "Q&A with experienced educators",
    "Customized learning plan recommendation",
  ];

  return (
    <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-5" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center"
        >
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 tracking-tight leading-tight mb-4 sm:mb-6"
            >
              Experience Vivekanandar Tuition Excellence
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-md leading-relaxed"
            >
              Discover our transformative teaching approach through a complimentary demo class with expert educators.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            >
              <a
                href="/Contact"
                className="relative inline-flex items-center px-6 sm:px-8 py-3 sm:py-3.5 bg-blue-600 text-white text-base sm:text-lg font-semibold rounded-md hover:bg-teal-700 transform hover:scale-102 hover:shadow-lg transition-all duration-300 group"
              >
                <Calendar size={18} className="mr-2 sm:w-5 sm:h-5" />
                <span>Book a Free Trial Now</span>
                <ChevronRight size={18} className="ml-2 sm:ml-3 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, boxShadow: "0 12px 24px rgba(0, 0, 0, 0.1)" }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative bg-white rounded-xl p-6 sm:p-8 shadow-md border border-gray-100 hover:border-gray-200 transition-all duration-300"
          >
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
              className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight mb-4 sm:mb-6"
            >
              What to Expect
            </motion.h3>
            <ul className="space-y-3 sm:space-y-4">
              {listItems.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1, ease: "easeOut" }}
                  className="flex items-start"
                >
                  <ChevronRight size={16} className="mr-3 mt-1 text-teal-600 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoCTA;