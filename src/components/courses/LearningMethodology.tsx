import React from 'react';
import { motion, useMotionTemplate, useMotionValue, animate } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';
import { BrainCircuit, BookMarked, Target, BarChart2, Sparkles } from 'lucide-react';

const methodology = [
  {
    icon: <BrainCircuit size={32} />,
    title: "Conceptual Clarity",
    description: "We focus on fundamentals rather than rote learning",
    color: "from-purple-500 to-indigo-600"
  },
  {
    icon: <BookMarked size={32} />,
    title: "Structured Curriculum",
    description: "Syllabus mapped to board and competitive exams",
    color: "from-blue-500 to-teal-600"
  },
  {
    icon: <Target size={32} />,
    title: "Personalized Approach",
    description: "Custom learning plans based on individual needs",
    color: "from-amber-500 to-orange-600"
  },
  {
    icon: <BarChart2 size={32} />,
    title: "Progress Tracking",
    description: "Regular assessments with detailed analytics",
    color: "from-emerald-500 to-green-600"
  }
];

const LearningMethodology = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-24">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-300 to-blue-300"
            initial={{
              x: Math.random() * 100 - 50 + 'vw',
              y: Math.random() * 100 - 50 + 'vh',
              scale: 0,
              opacity: 0
            }}
            animate={{
              x: [0, Math.random() * 200 - 100 + 'px'],
              y: [0, Math.random() * 200 - 100 + 'px'],
              scale: [0, Math.random() * 1.5 + 0.5, 0],
              opacity: [0, 0.3, 0],
              transition: {
                duration: Math.random() * 15 + 15,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: Math.random() * 5
              }
            }}
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              filter: 'blur(40px)'
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10">
        <SectionHeader
          title="Our Proven Learning Framework"
          subtitle="Why thousands of students choose our methodology"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {methodology.map((item, index) => (
            <MethodologyCard key={index} index={index} {...item} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-24 relative overflow-hidden rounded-3xl bg-black p-0.5 shadow-2xl"
        >
          <div className="relative z-10 rounded-[calc(1.5rem-1px)] bg-black p-10 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="inline-flex mb-6"
            >
              <Sparkles className="w-10 h-10 text-yellow-400 animate-pulse" />
            </motion.div>
            
            <motion.h3
              className="text-3xl md:text-4xl font-bold mb-4 text-white"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Ready for <span className="text-white">transformative</span> learning?
            </motion.h3>
            
            <motion.p
              className="text-xl text-white mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Experience our methodology with a free demo class
            </motion.p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-blue-700 transition-all relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Book a Free Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MethodologyCard = ({ icon, title, description, color, index }: any) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.3), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring' }}
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        animate(mouseX, 0, { duration: 0.5 });
        animate(mouseY, 0, { duration: 0.5 });
      }}
      className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-lg group"
    >
      <motion.div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0" />
      <div className="absolute inset-0.5 rounded-[calc(1rem-1px)] bg-gradient-to-b from-white to-gray-50" />
      
      <div className="relative z-10 h-full p-8 flex flex-col">
        <motion.div
          whileHover={{ y: -5 }}
          className={`w-16 h-16 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r ${color} shadow-lg`}
        >
          {React.cloneElement(icon, { className: "w-8 h-8 text-white" })}
        </motion.div>
        
        <motion.h3 
          className="text-2xl font-bold text-gray-900 mb-3"
          whileHover={{ x: 2 }}
        >
          {title}
        </motion.h3>
        
        <motion.p 
          className="text-gray-600 mb-6"
          whileHover={{ x: 2 }}
        >
          {description}
        </motion.p>
        
        <motion.div 
          className="mt-auto w-full h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"
          initial={{ scaleX: 0.8 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        />
      </div>
    </motion.div>
  );
};

export default LearningMethodology;