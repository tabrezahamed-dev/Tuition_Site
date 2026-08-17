import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

type FeatureCircleProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
};

const FeatureCircle = ({ icon, title, description, delay = 0 }: FeatureCircleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="flex flex-col items-center max-w-xs group transform-gpu hover:scale-[1.03] transition-transform duration-300 ease-out"
    >
      <div className="relative w-64 h-64 md:w-72 md:h-72">
        <div className="w-full h-full rounded-full bg-[#fffce8] shadow-xl flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute w-full h-full rounded-full border-[6px] border-transparent border-t-[#3bbcff] border-r-[#3bbcff] z-0 animate-spin-slow"
            style={{ transform: 'rotate(45deg)', borderTopRightRadius: '100%' }}
          ></div>

          <div className="flex flex-col items-center text-center px-6 z-10">
            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#3bbcff] transition-colors duration-300">
              {title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="absolute -top-5 -left-5 w-16 h-16 rounded-full bg-white border border-gray-300 shadow-md flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const { scrollY } = useScroll();

  const rotateLeft = useSpring(useTransform(scrollY, [0, 1000], [0, 360]), { stiffness: 60, damping: 20 });
  const rotateRight = useSpring(useTransform(scrollY, [0, 1000], [360, 0]), { stiffness: 60, damping: 20 });

  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="#3bbcff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
      title: 'Experienced Teachers',
      description: 'Veteran educators with proven academic success and deep mentorship.',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
      title: 'Personalized Attention',
      description: 'One-on-one support, small batches, and adaptive teaching strategies.',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="#3bbcff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
      title: 'Modern Learning Tools',
      description: 'Tech-forward classrooms with smartboards, tablets & digital systems.',
    },
  ];

  return (
    <section className="relative bg-white overflow-hidden py-24">
      {/* Left circle */}
      <motion.div
        style={{ rotate: rotateLeft }}
        className="hidden md:block absolute left-[-400px] top-1/2 w-[700px] h-[700px] rounded-full bg-accent-500 opacity-20 blur-2xl pointer-events-none z-0"
      ></motion.div>

      {/* Right circle */}
      <motion.div
        style={{ rotate: rotateRight }}
        className="hidden md:block absolute right-[-400px] top-[20%] w-[700px] h-[700px] rounded-full bg-accent-500 opacity-20 blur-2xl pointer-events-none z-0"
      ></motion.div>

      <div className="container mx-auto px-4 z-10 relative">
        
        {/* NEW Heading - Clean, No Gradient */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 inline-block border-b-4 border-accent-500 pb-2">
            Why Choose Us
          </h2>
          <p className="mt-4 text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            We don’t just teach — we empower, guide, and prepare students for success.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-12">
          {features.map((feature, index) => (
            <FeatureCircle
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={0.2 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
