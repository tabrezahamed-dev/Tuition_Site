import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Button from '../ui/Button';
import { BookOpen, ChevronRight, GraduationCap, ArrowRight } from 'lucide-react';

const CoursesHero = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [typingForward, setTypingForward] = useState(true);

  const texts = [
    "Academic Excellence",
    "Future-Ready Curriculum",
    "World-Class Education"
  ];

  // Typing effect
  useEffect(() => {
    const currentText = texts[currentTextIndex];
    let timeout: NodeJS.Timeout;

    if (typingForward) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setTypingForward(false), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length - 1));
        }, 50);
      } else {
        setCurrentTextIndex((currentTextIndex + 1) % texts.length);
        setTypingForward(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentTextIndex, typingForward]);

  // Animation triggers
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <div className="relative pt-28 pb-32 bg-white overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48cmVjdCB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMzAgMTVMMTUgMzBNNDUgMTVMMzAgMzBNNDUgNDVMMzAgMzBNMTUgNDVMMzAgMzAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')]" />

      {/* Floating abstract shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-gray-900"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-gray-900"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Headline with typing effect */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { 
                  duration: 0.8, 
                  ease: [0.22, 1, 0.36, 1] 
                } 
              }
            }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-blue-600">Elevate</span> Your Learning{' '}
              <div className="relative inline-flex justify-center items-center min-w-[20ch] bg-blue-100/20 backdrop-blur-sm rounded-md px-2 py-1">
                <span
                  className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 text-center"
                  aria-live="polite"
                  aria-label={`Typing: ${displayText}`}
                >
                  {displayText}
                </span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="absolute right-0 w-1 h-6 bg-blue-600"
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-600"
                  initial={{ scaleX: 0 }}
                  animate={{ 
                    scaleX: typingForward ? 1 : 0,
                    originX: typingForward ? 0 : 1
                  }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  style={{ width: '100%' }}
                />
              </div>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our rigorous academic programs are designed to challenge students and prepare them for success in higher education and beyond.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { 
                  duration: 0.8,
                  delay: 0.8
                } 
              }
            }}
            className="flex flex-wrap justify-center gap-6 mb-20"
          >
            <Button 
              variant="primary" 
              size="lg"
              icon={<BookOpen size={20} />}
              className="group"
            >
              <span>Explore Programs</span>
              <motion.div
                className="ml-2"
                animate={{ x: [0, 4, 0] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <ArrowRight size={20} />
              </motion.div>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
              icon={<GraduationCap size={20} />}
            >
              <span>Academic Counseling</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {[
            { 
              title: "High School Program", 
              description: "Grades 9-10", 
              stat: "98%",
              statLabel: "Pass Rate",
              icon: <GraduationCap size={24} className="text-blue-600" />
            },
            { 
              title: "Higher Secondary", 
              description: "Grades 11-12", 
              stat: "85%",
              statLabel: "University Admission",
              icon: <BookOpen size={24} className="text-blue-600" />
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-6">{item.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-blue-600">{item.stat}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">{item.statLabel}</div>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <button className="text-blue-600 font-medium flex items-center group">
                  <span className="group-hover:underline">Learn more</span>
                  <ChevronRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400 text-sm mb-1"
        >
          Scroll to explore
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          className="w-4 h-4 border-r-2 border-b-2 border-gray-400 rotate-45"
        />
      </motion.div>
    </div>
  );
};

export default CoursesHero;