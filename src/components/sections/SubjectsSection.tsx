import React from 'react';
import { motion, useMotionTemplate, useMotionValue, animate } from 'framer-motion';
import { ChevronRight, BookOpen, Atom, SquareDot, Languages, Leaf, Type } from 'lucide-react';

interface IconComponents {
  Tamil: typeof Languages;
  English: typeof BookOpen;
  Mathematics: typeof SquareDot;
  Physics: typeof Atom;
  Chemistry: typeof Atom;
  Biology: typeof Leaf;
  Hindi: typeof Type;
}

const iconComponents: IconComponents = {
  Tamil: Languages,
  English: BookOpen,
  Mathematics: SquareDot,
  Physics: Atom,
  Chemistry: Atom,
  Biology: Leaf,
  Hindi: Type,
};

interface SubjectCardProps {
  title: keyof IconComponents;
  description: string;
  delay: number;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ title, description, delay }) => {
  const Icon = iconComponents[title] || BookOpen;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, var(--card-accent), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const accentColors: Record<keyof IconComponents, string> = {
    Tamil: 'rgba(100, 181, 104, 0.3)',
    English: 'rgba(147, 118, 209, 0.3)',
    Mathematics: 'rgba(255, 121, 75, 0.3)',
    Physics: 'rgba(66, 165, 233, 0.3)',
    Chemistry: 'rgba(240, 78, 135, 0.3)',
    Biology: 'rgba(34, 197, 94, 0.3)',
    Hindi: 'rgba(249, 115, 22, 0.3)',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
      viewport={{ once: true, margin: '-100px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        animate(mouseX, 0, { duration: 0.5 });
        animate(mouseY, 0, { duration: 0.5 });
      }}
      className="relative h-[450px] rounded-3xl p-8 bg-gray-900/90 backdrop-blur-2xl border border-gray-700 shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:border-gray-500 group"
      style={{ '--card-accent': accentColors[title] } as React.CSSProperties}
    >
      <motion.div
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background }}
      />

      <div className="absolute inset-0 z-0 opacity-10 [mask-image:linear-gradient(to_bottom,transparent,black)]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-start justify-between h-full">
        <motion.div
          initial={{ y: 30, opacity: 0, rotate: -10 }}
          whileInView={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{
            delay: delay + 0.1,
            type: 'spring',
            stiffness: 500,
            damping: 15,
          }}
          whileHover={{
            y: -10,
            rotate: 5,
            scale: 1.1,
            transition: { duration: 0.3 },
          }}
          className="w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 shadow-lg mb-6 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300 backdrop-blur-md"
        >
          <Icon
            className="w-8 h-8 text-white group-hover:text-[var(--card-accent)] transition-colors duration-300"
            strokeWidth={2}
          />
        </motion.div>

        <div className="space-y-4">
          <motion.h3
            className="text-3xl font-bold text-white tracking-tight"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              delay: delay + 0.2,
              type: 'spring',
              stiffness: 400,
              damping: 12,
            }}
          >
            {title}
            <span className="block w-16 h-1.5 bg-[var(--card-accent)] mt-2 rounded-full opacity-90 group-hover:scale-x-125 transition-transform duration-300"></span>
          </motion.h3>

          <motion.p
            className="text-lg text-gray-300 leading-relaxed max-w-xs"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              delay: delay + 0.3,
              duration: 0.9,
            }}
          >
            {description}
          </motion.p>
        </div>

        <motion.a
          href="/courses"
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-gray-900 hover:bg-white px-6 py-3 rounded-full border border-white/20 hover:border-white transition-all duration-300 group-hover:shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              delay: delay + 0.4,
              type: 'spring',
              stiffness: 600,
              damping: 15,
            },
          }}
          whileHover={{
            scale: 1.08,
            backgroundColor: 'var(--card-accent)',
            borderColor: 'transparent',
            boxShadow: '0 0 15px rgba(255,255,255,0.3)',
          }}
        >
          Explore Courses
          <ChevronRight size={18} className="transition-transform group-hover:translate-x-2 duration-300" />
        </motion.a>
      </div>

      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute z-0 rounded-full bg-[var(--card-accent)]"
          initial={{
            opacity: 0,
            scale: 0,
            x: Math.random() * 120 - 60,
            y: Math.random() * 120 - 60,
          }}
          animate={{
            opacity: [0, 0.4, 0],
            scale: [0, Math.random() * 0.7 + 0.7, 0],
            x: [0, Math.random() * 120 - 60],
            y: [0, Math.random() * 120 - 60],
            transition: {
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              repeatType: 'reverse',
              delay: Math.random() * 4,
            },
          }}
          style={{
            width: `${Math.random() * 12 + 6}px`,
            height: `${Math.random() * 12 + 6}px`,
            filter: 'blur(2px)',
          }}
        />
      ))}
    </motion.div>
  );
};

const SubjectsSection: React.FC = () => {
  const subjects: SubjectCardProps[] = [
    {
      title: 'Tamil',
      description: 'Dive into the vibrant world of Tamil literature, exploring classical poetry and modern narratives with expert guidance.',
      delay: 0.1,
    },
    {
      title: 'English',
      description: 'Hone your global communication skills through in-depth study of literature, writing, and critical analysis.',
      delay: 0.2,
    },
    {
      title: 'Mathematics',
      description: 'Sharpen your problem-solving skills with advanced mathematical concepts and practical applications.',
      delay: 0.3,
    },
    {
      title: 'Physics',
      description: 'Unravel the mysteries of the universe through theoretical and experimental exploration of physical laws.',
      delay: 0.4,
    },
    {
      title: 'Chemistry',
      description: 'Discover the science of matter, mastering chemical reactions and molecular interactions.',
      delay: 0.5,
    },
    {
      title: 'Biology',
      description: 'Explore the wonders of life, from cellular processes to ecosystems, with hands-on learning.',
      delay: 0.6,
    },
    {
      title: 'Hindi',
      description: 'Master the beauty of Hindi language and literature, from poetry to contemporary works.',
      delay: 0.7,
    },
  ];

  return (
    <section className="relative pt-12 pb-24 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/5 left-1/5 w-96 h-96 rounded-full bg-blue-200 filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/5 w-80 h-80 rounded-full bg-purple-200 filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            },
          }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <motion.p
              className="text-lg font-semibold text-gray-500 mb-4 tracking-wider"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              ACADEMIC EXCELLENCE
            </motion.p>
            <motion.h2
              className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 bg-clip-text text-transparent bg-black"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Comprehensive Curriculum
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Our interdisciplinary approach blends traditional wisdom with modern teaching methods, fostering intellectual growth across all disciplines.
            </motion.p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.slice(0, 4).map((subject, index) => (
            <SubjectCard
              key={index}
              title={subject.title}
              description={subject.description}
              delay={subject.delay}
            />
          ))}
          
          {/* First row of 4 cards */}
          {subjects.slice(4, 7).map((subject, index) => (
            <SubjectCard
              key={index + 4}
              title={subject.title}
              description={subject.description}
              delay={subject.delay}
            />
          ))}
          
          {/* Second row with All Subjects card */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                delay: 0.8,
                ease: [0.16, 1, 0.3, 1],
              },
            }}
            viewport={{ once: true, margin: '-100px' }}
            className="relative h-[450px] rounded-3xl p-8 bg-white/95 overflow-hidden shadow-2xl border border-gray-200 hover:shadow-[0_0_25px_rgba(0,0,0,0.1)] transition-all duration-500 col-span-1 md:col-span-2 lg:col-span-1"
          >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="relative z-10 flex flex-col items-start justify-between h-full text-gray-900">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, type: 'spring', stiffness: 500, damping: 15 }}
                className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gray-900/10 backdrop-blur-md mb-6 shadow-lg"
              >
                <BookOpen className="w-8 h-8 text-gray-900" strokeWidth={2} />
              </motion.div>

              <div className="space-y-4">
                <motion.h3
                  className="text-3xl font-bold text-gray-900"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.0, type: 'spring', stiffness: 400, damping: 12 }}
                >
                  All Subjects
                  <span className="block w-16 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 mt-2 rounded-full"></span>
                </motion.h3>
                <motion.p
                  className="text-lg text-gray-600 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                >
                  Discover our complete academic portfolio with integrated learning pathways across all disciplines and specialized programs.
                </motion.p>
              </div>

              <motion.a
                href="/courses"
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-white hover:bg-gray-900 px-6 py-3 rounded-full border border-gray-300 hover:border-gray-900 transition-all duration-300 hover:shadow-lg w-full justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, type: 'spring', stiffness: 600, damping: 15 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 10px 20px -5px rgba(0,0,0,0.1)'
                }}
              >
                View Full Curriculum
                <ChevronRight size={18} className="transition-transform hover:translate-x-2 duration-300" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SubjectsSection;