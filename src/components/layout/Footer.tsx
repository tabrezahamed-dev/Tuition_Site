import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, Clock } from 'lucide-react';

const Footer = () => {
  // Animation variants for the container
  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // Animation variants for links
  const linkVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    hover: { scale: 1.05, color: '#3B82F6', transition: { duration: 0.2 } },
  };

  // Animation variants for social icons
  const iconVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    hover: { scale: 1.2, rotate: 5, color: '#3B82F6', transition: { duration: 0.2 } },
  };

  return (
    <footer className="bg-white text-gray-900 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        {/* Single Div for Main Content */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Company Information */}
          <div>
            <h3 className="text-2xl font-black mb-4">Vivekanandar Tuition</h3>
            <p className="text-gray-600 mb-6 leading-relaxed font-bold">
              Elite learning for every child. Building foundations for academic excellence and lifelong success.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  variants={iconVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                  className="text-gray-500"
                  aria-label={`${social.icon.name} link`}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-black mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/courses', label: 'Our Courses' },
                { to: '/soap-products', label: 'SOAP Products' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link, index) => (
                <motion.li
                  key={index}
                  variants={linkVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                >
                  <Link to={link.to} className="text-gray-600 font-bold">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-2xl font-black mb-4">Our Services</h3>
            <ul className="space-y-3">
              {[
                'Tution Courses',
                'Soap Products',
              ].map((course, index) => (
                <motion.li
                  key={index}
                  variants={linkVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                >
                  <Link to="/courses" className="text-gray-600 font-bold">
                    {course}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-black mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <motion.li
                variants={linkVariants}
                initial="initial"
                animate="animate"
                className="flex items-start"
              >
                <MapPin size={20} className="mr-3 mt-1 text-[#3B82F6]" />
                <span className="text-gray-600 font-bold">Gkm Street,Chennai 600001</span>
              </motion.li>
              <motion.li
                variants={linkVariants}
                initial="initial"
                animate="animate"
                className="flex items-center"
              >
                <Phone size={20} className="mr-3 text-[#3B82F6]" />
                <span className="text-gray-600 font-bold">+91 98765 43210</span>
              </motion.li>
              <motion.li
                variants={linkVariants}
                initial="initial"
                animate="animate"
                className="flex items-center"
              >
                <Mail size={20} className="mr-3 text-[#3B82F6]" />
                <span className="text-gray-600 font-bold">Vivekanandar Tution@gmail.com</span>
              </motion.li>
              <motion.li
                variants={linkVariants}
                initial="initial"
                animate="animate"
                className="flex items-start"
              >
                <Clock size={20} className="mr-3 mt-1 text-[#3B82F6]" />
                <span className="text-gray-600 font-bold">
                  Monday - Saturday: 9:00 AM - 6:00 PM<br />
                  Sunday: Closed
                </span>
              </motion.li>
            </ul>
          </div>
        </motion.div>

        <hr className="border-gray-200 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-sm font-bold"
          >
            © {new Date().getFullYear()} Vivekanandar Tuition. All rights reserved.
          </motion.p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            {[
              { to: '#', label: 'Privacy Policy' },
              { to: '#', label: 'Terms of Service' },
            ].map((link, index) => (
              <motion.div
                key={index}
                variants={linkVariants}
                initial="initial"
                animate="animate"
                whileHover="hover"
              >
                <Link to={link.to} className="text-gray-500 text-sm font-bold">
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;