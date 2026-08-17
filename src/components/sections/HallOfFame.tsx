import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Video, BarChart, Users, BookOpen } from 'lucide-react';

interface ExperienceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  delay: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ title, description, icon, color, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9, rotate: -5 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      whileHover={{ y: -10, scale: 1.03, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)", borderColor: "rgba(255, 255, 255, 0.3)" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative rounded-2xl p-6 sm:p-8 bg-white/10 backdrop-blur-lg flex flex-col min-h-[280px] sm:min-h-[320px] cursor-pointer shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-500 group overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] group-hover:bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.2),transparent)] transition-all duration-500" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute w-2 h-2 bg-gold-400 rounded-full top-1/3 left-1/3 animate-pulse" />
        <div className="absolute w-2 h-2 bg-white rounded-full bottom-1/4 right-1/4 animate-ping" />
      </div>
      <div className="relative z-10 flex flex-col space-y-4 sm:space-y-5">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: 360 }}
          whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
          whileHover={{ scale: 1.2, rotate: 10 }}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          className={`p-3 sm:p-4 rounded-xl w-fit text-white ${color} shadow-md transition-transform duration-400`}
        >
          {icon}
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
          className="text-2xl sm:text-3xl font-extrabold text-white tracking-tighter leading-tight drop-shadow-lg"
        >
          {title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.4 }}
          className="text-sm sm:text-base text-gray-200 font-medium leading-relaxed drop-shadow-sm"
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
};

const LearningExperience = () => {
  const experiences = [
    {
      title: "Interactive Lessons",
      description: "Dive into visionary lessons crafted to spark curiosity and master complex concepts.",
      icon: <BookOpen size={24} className="sm:w-7 sm:h-7" />,
      color: "bg-blue-700",
      delay: 0.1,
    },
    {
      title: "Live Classes",
      description: "Join immersive, real-time sessions with world-class educators for unparalleled guidance.",
      icon: <Video size={24} className="sm:w-7 sm:h-7" />,
      color: "bg-indigo-700",
      delay: 0.2,
    },
    {
      title: "Progress Tracking",
      description: "Chart your journey with elegant analytics, designed to illuminate your growth.",
      icon: <BarChart size={24} className="sm:w-7 sm:h-7" />,
      color: "bg-teal-700",
      delay: 0.3,
    },
    {
      title: "Community Support",
      description: "Thrive in a dynamic global network of learners, united by a passion for excellence.",
      icon: <Users size={24} className="sm:w-7 sm:h-7" />,
      color: "bg-rose-700",
      delay: 0.4,
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 bg-[linear-gradient(180deg,#0f172a_0%,#1e293b_100%)] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(59,130,246,0.1),rgba(236,72,153,0.1))] opacity-20 animate-gradient" />
      <div className="absolute inset-0">
        <div className="absolute w-2 h-2 bg-gold-400 rounded-full top-1/4 left-1/5 animate-pulse delay-100" />
        <div className="absolute w-2 h-2 bg-white rounded-full bottom-1/5 right-1/6 animate-ping delay-200" />
        <div className="absolute w-1 h-1 bg-blue-400 rounded-full top-1/2 left-3/4 animate-pulse delay-300" />
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-24"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tighter leading-tight drop-shadow-xl">
            Redefine Your Learning Journey
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 sm:mt-6 text-lg sm:text-2xl md:text-3xl text-gray-200 max-w-4xl mx-auto font-medium leading-relaxed drop-shadow-md"
          >
            Experience an educational revolution, meticulously designed to inspire and empower.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              title={experience.title}
              description={experience.description}
              icon={experience.icon}
              color={experience.color}
              delay={experience.delay}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          animate={{ scale: [1, 1.03, 1], transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" } }}
          viewport={{ once: true }}
          className="text-center mt-16 sm:mt-24"
        >
          <a
            href="/courses#hero"
            className="relative inline-flex items-center px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-lg sm:text-xl font-semibold rounded-xl hover:from-blue-800 hover:to-indigo-800 transform hover:scale-110 transition-all duration-500 shadow-2xl group overflow-hidden"
          >
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="relative z-10">Start Learning Now</span>
            <ChevronRight size={20} className="ml-3 sm:ml-4 transform group-hover:translate-x-2 transition-transform duration-400 relative z-10 sm:w-6 sm:h-6" />
          </a>
        </motion.div>
      </div>
      <style>
        {`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradient 15s ease infinite;
          }
        `}
      </style>
    </section>
  );
};

export default LearningExperience;