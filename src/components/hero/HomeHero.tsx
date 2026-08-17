import React, { useEffect, useState, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import Button from '../ui/Button';

const HomeHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 }); // Trigger when 30% of the section is visible
  const controls = useAnimation();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [isInView, controls]);

  // Animation variants for staggered text content
  const textVariants = {
    hidden: { opacity: 0, x: -30 }, // Slightly from the left
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Animation variants for container to stagger children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  // Animation variants for image
  const imageVariants = {
    hidden: { opacity: 0, x: 30, rotate: 3 }, // Slightly from the right
    visible: {
      opacity: 1,
      x: 0,
      rotate: 3,
      transition: { duration: 0.8, type: 'spring', stiffness: 80 },
    },
  };

  // Particle animation
  const particleVariants = {
    animate: {
      y: [0, -20, 0],
      opacity: [0.2, 0.4, 0.2],
      transition: { repeat: Infinity, duration: 5, ease: 'linear' },
    },
  };

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isLoaded &&
          [...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-blue-200/30"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.3 + 0.2,
              }}
              variants={particleVariants}
              animate="animate"
              style={{
                width: `${Math.random() * 60 + 30}px`,
                height: `${Math.random() * 60 + 30}px`,
                filter: 'blur(10px)',
              }}
            />
          ))}
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20 md:pt-40 md:pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div className="text-gray-900">
              <motion.h1
                variants={textVariants}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              >
                Vivekanandar Tuition  Elite Learning for Every Child
              </motion.h1>
              <motion.div
                variants={textVariants}
                className="text-xl md:text-2xl text-blue-600 mb-4"
              >
                <TypeAnimation
                  sequence={[
                    'Empowering Young Minds',
                    2000,
                    'Fostering Academic Success',
                    2000,
                    'Inspired by Vivekananda',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="inline-block"
                />
              </motion.div>
              <motion.p
                variants={textVariants}
                className="text-xl md:text-2xl text-gray-600 mb-8"
              >
                Building foundations for academic excellence and lifelong success.
              </motion.p>
              <motion.div variants={textVariants} className="flex flex-wrap gap-4">
                <Button variant="accent" size="lg">
                  Book a Free Demo
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-900 text-gray-900 hover:bg-gray-100"
                  to="/courses"
                  icon={<ChevronRight size={20} />}
                >
                  Explore Courses
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              variants={imageVariants}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className="block mx-auto"
            >
              <div className="bg-white p-4 md:p-6 rounded-lg shadow-xl relative">
                <img
                  src="images/swami.png"
                  alt="Students learning"
                  className="rounded-md w-full h-auto object-cover max-w-full"
                />
                <motion.div
                  variants={textVariants}
                  className="absolute -bottom-2 md:-bottom-4 -left-2 md:-left-4 bg-accent-500 text-white p-2 md:p-4 rounded-lg shadow-lg transform -rotate-6"
                >
                  <p className="font-bold text-sm md:text-base">98% Success Rate</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomeHero;