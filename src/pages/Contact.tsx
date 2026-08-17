import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import ContactHero from '../components/hero/ContactHero';
import ContactForm from '../components/contact/ContactForm';

const Contact = () => {
  useEffect(() => {
    document.title = 'Contact Us - BrightEdge Tuition';
  }, []);

  const contactMethods = [
    {
      icon: Phone,
      title: "Instant Call Support",
      items: ["+91 90031 01223"],
      color: "bg-blue-900", // Deep blue (#1E3A8A)
      iconBg: "bg-blue-900/10",
      delay: 0.1
    },
    {
      icon: Mail,
      title: "Email Correspondence",
      items: ["sudhaachem@gmail.com"],
      color: "bg-blue-900",
      iconBg: "bg-blue-900/10",
      delay: 0.2
    }
  ];

  const centers = [
    {
      title: "Center 1",
      address: "4/133, Muthu Mariamman koil Street, M A.Nagar, Near Saravana super market, Redhills, Chennai 600052",
      color: "bg-blue-900",
      delay: 0.1
    },
    {
      title: "Center 2",
      address: "4/489 A Madurai veeran koil Street, P. T.Moorthi Nagar, Padianallur, Redhills (Land mark Madurai veeran koil), Chennai 600052",
      color: "bg-blue-900",
      delay: 0.2
    }
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-900/5 blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-blue-900/5 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-blue-900/5 blur-3xl"></div>
      </motion.div>

      <ContactHero />
      
      {/* Floating Particles Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0,
              x: Math.random() * 100,
              y: Math.random() * 100,
              rotate: Math.random() * 360
            }}
            animate={{
              opacity: [0, 0.3, 0],
              x: Math.random() * 1000,
              y: Math.random() * 1000,
              rotate: Math.random() * 720,
              transition: {
                duration: 20 + Math.random() * 20,
                repeat: Infinity,
                ease: "linear"
              }
            }}
            className="absolute text-blue-900/30"
            style={{
              fontSize: `${Math.random() * 10 + 5}px`
            }}
          >
            ✦
          </motion.div>
        ))}
      </div>

      {/* Main Contact Section */}
      <section className="relative py-24">
        <div className="container-custom max-w-7xl">
          {/* Floating Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateY: 15 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
            className="relative bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-black/10 mx-auto max-w-4xl"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="absolute -top-1 -left-1 w-64 h-64 bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            <div className="absolute -bottom-1 -right-1 w-64 h-64 bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            
            <div className="relative z-10 p-1">
              <div className="bg-blue-900 p-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center"
                >
                  <Sparkles className="text-white mr-3" />
                  <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-blue-100 mt-2"
                >
                  Our team will respond within 24 hours
                </motion.p>
              </div>
              <div className="p-8">
                <ContactForm />
              </div>
            </div>
          </motion.div>

          {/* Contact Options */}
          <div className="mt-32 relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="absolute -z-10 inset-0 flex items-center justify-center"
            >
              <div className="w-full max-w-3xl h-96 rounded-full bg-blue-900/5 blur-3xl"></div>
            </motion.div>

            <h3 className="text-center text-5xl font-bold text-black mb-16">Contact Options</h3>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 max-w-5xl mx-auto">
              <AnimatePresence>
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, rotateZ: -5 }}
                    whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
                    whileHover={{ y: -12, scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.15)" }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: method.delay
                    }}
                    viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden border border-black/10 shadow-xl hover:shadow-2xl transition-all w-full max-w-md"
                  >
                    <div className="p-8 relative">
                      <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-blue-900/10"></div>
                      <div className={`w-16 h-16 ${method.iconBg} rounded-xl flex items-center justify-center mb-6`}>
                        <method.icon className="w-8 h-8 text-blue-900" />
                      </div>
                      <h4 className="text-2xl font-bold text-black mb-4">{method.title}</h4>
                      <div className="space-y-3">
                        {method.items.map((item, i) => (
                          <p key={i} className="text-lg text-black flex items-center">
                            <span className="inline-block w-3 h-3 rounded-full bg-blue-900 mr-3"></span>
                            {method.title === "Instant Call Support" ? (
                              <a
                                href={`tel:${item.replace(/\s/g, '')}`}
                                className="text-black no-underline hover:underline"
                                aria-label={`Call ${item}`}
                              >
                                {item}
                              </a>
                            ) : (
                              <a
                                href={`mailto:${item}`}
                                className="text-black no-underline hover:underline"
                                aria-label={`Email ${item}`}
                              >
                                {item}
                              </a>
                            )}
                          </p>
                        ))}
                      </div>
                      {method.title === "Instant Call Support" ? (
                        <motion.a
                          href={`tel:${method.items[0].replace(/\s/g, '')}`}
                          whileHover={{ x: 8, scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center text-base font-semibold px-5 py-2 mt-6 rounded-lg bg-blue-900 text-white hover:bg-blue-800 transition-all no-underline"
                          aria-label="Call now"
                        >
                          Connect Now
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </motion.a>
                      ) : (
                        <motion.a
                          href={`mailto:${method.items[0]}`}
                          whileHover={{ x: 8, scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center text-base font-semibold px-5 py-2 mt-6 rounded-lg bg-blue-900 text-white hover:bg-blue-800 transition-all no-underline"
                          aria-label="Email now"
                        >
                          Connect Now
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Centers Section */}
          <div className="mt-20 relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="absolute -z-10 inset-0 flex items-center justify-center"
            >
              <div className="w-full max-w-3xl h-64 rounded-full bg-blue-900/5 blur-3xl"></div>
            </motion.div>

            <h3 className="text-center text-5xl font-bold text-black mb-16">Our Centers</h3>
            
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-4 max-w-5xl mx-auto">
              <AnimatePresence>
                {centers.map((center, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, rotateZ: -5 }}
                    whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
                    whileHover={{ y: -12, scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.15)" }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: center.delay
                    }}
                    viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden border border-black/10 shadow-xl hover:shadow-2xl transition-all w-full max-w-md min-h-[180px] flex items-center"
                  >
                    <div className="p-8 relative w-full">
                      <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-blue-900/10"></div>
                      <h4 className="text-2xl font-bold text-black mb-4">{center.title}</h4>
                      <p className="text-lg text-black flex items-center break-words">
                        <MapPin className="w-6 h-6 mr-3 text-blue-900 flex-shrink-0" />
                        <span>{center.address}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Feel Free to Contact Section */}
          <section className="relative py-24 bg-blue-900/5 mt-32">
            <div className="max-w-7xl mx-auto">
              {/* Background Decorative Lines */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="absolute inset-0 -z-10"
              >
                <svg className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 100C200 150 400 50 700 200" stroke="black" strokeWidth="2" strokeDasharray="10 10"/>
                  <path d="M100 300C300 350 500 250 800 400" stroke="black" strokeWidth="2" strokeDasharray="10 10"/>
                  <path d="M200 500C400 550 600 450 900 600" stroke="black" strokeWidth="2" strokeDasharray="10 10"/>
                </svg>
              </motion.div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, type: "spring" }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 text-center">
                  Feel Free to Contact Us
                </h2>
                <p className="text-lg text-black/70 max-w-3xl mb-8 text-center">
                  We're here to answer your questions, provide guidance, and help you start your journey with BrightEdge Tuition.
                </p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      scale: [1, 1.05, 1],
                      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="bg-blue-900 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-blue-800 transition-all flex items-center"
                  >
                    Reach Out Now
                    <ArrowRight className="w-6 h-6 ml-3" />
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default Contact;