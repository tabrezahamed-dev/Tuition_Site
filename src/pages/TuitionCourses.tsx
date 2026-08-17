import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Calculator, Atom, FlaskConical, Languages, Leaf, BookText } from 'lucide-react';
import CoursesHero from '../components/hero/CoursesHero';
import SectionHeader from '../components/shared/SectionHeader';
import LearningMethodology from '../components/courses/LearningMethodology';

const subjectImages = {
  Tamil: '/images/tamil (2).png',
  English: '/images/english (1).jpg',
  Mathematics: '/images/maths (1).jpg',
  Physics: '/images/physics (1).jpg',
  Chemistry: '/images/chemistry (1).jpg',
  Biology: '/images/biology.jpeg',
  Hindi: '/images/hindi.jpg'
};

const TuitionCourses = () => {
  const [activeSubject, setActiveSubject] = useState('Tamil');

  const subjects = [
    {
      name: "Tamil",
      icon: Languages,
      color: "bg-emerald-500",
      description: "Our Tamil program offers comprehensive language training from basic to advanced levels. We focus on:\n\n• Classical Tamil literature appreciation\n• Modern language usage and grammar\n• Creative writing skills development\n• Exam preparation for all boards",
      highlights: [
        "Weekly creative writing challenges",
        "Thirukkural recitation competitions",
        "Personalized feedback on compositions",
        "Monthly cultural immersion events"
      ]
    },
    {
      name: "English",
      icon: BookOpen,
      color: "bg-blue-500",
      description: "Master English language skills with our specialized program covering:\n\n• Grammar and composition\n• Literature analysis\n• Communication skills\n• Competitive exam preparation",
      highlights: [
        "Monthly book club meetings",
        "Guest lectures by published authors",
        "Writing portfolio development",
        "Accent neutralization training"
      ]
    },
    {
      name: "Hindi",
      icon: BookText,
      color: "bg-orange-500",
      description: "Our Hindi program provides comprehensive language training covering:\n\n• Grammar and vocabulary building\n• Literature appreciation\n• Conversational Hindi practice\n• Exam preparation for all levels",
      highlights: [
        "Weekly storytelling sessions",
        "Hindi poetry recitation",
        "Bollywood song analysis",
        "Cultural exchange programs"
      ]
    },
    {
      name: "Mathematics",
      icon: Calculator,
      color: "bg-amber-500",
      description: "Discover the elegance of numbers with our Mathematics program that makes abstract concepts tangible through:\n\n• Visual problem-solving approaches\n• Competitive exam strategies\n• Real-world math applications\n• Advanced topic mentoring",
      highlights: [
        "Math Olympiad training",
        "3D geometry visualization tools",
        "Weekly puzzle challenges",
        "Financial mathematics modules"
      ]
    },
    {
      name: "Physics",
      icon: Atom,
      color: "bg-violet-500",
      description: "Unlock the secrets of the universe through our hands-on Physics program featuring:\n\n• Laboratory simulation experiments\n• Nobel Prize concept breakdowns\n• Space science applications\n• Engineering principles",
      highlights: [
        "Monthly science fair participation",
        "Telescope observation nights",
        "Guest lectures by research scientists",
        "DIY project showcases"
      ]
    },
    {
      name: "Chemistry",
      icon: FlaskConical,
      color: "bg-rose-500",
      description: "Experience the magic of molecules with our Chemistry program that blends theory with demonstrations:\n\n• Reaction mechanism animations\n• Industrial chemistry case studies\n• Environmental chemistry focus\n• Medical applications",
      highlights: [
        "Molecular model building kits",
        "Chemical magic shows",
        "Lab safety certification",
        "Nanotechnology introductions"
      ]
    },
    {
      name: "Biology",
      icon: Leaf,
      color: "bg-green-500",
      description: "Explore the wonders of life with our Biology program that combines theory with practical learning:\n\n• Microscopic world exploration\n• Human anatomy studies\n• Ecology and environmental science\n• Biotechnology applications",
      highlights: [
        "Microscope lab sessions",
        "Field trips to nature reserves",
        "Dissection workshops",
        "Guest lectures by medical professionals"
      ]
    }
  ];

  const activeSubjectData = subjects.find(subject => subject.name === activeSubject) || subjects[0];

  const tutors = [
    {
      name: "Mr M.Sudhakar",
      subject: "Chemistry",
      experience: "24+ years experience",
      specialization: "Specializes in Physical, Organic & Inorganic Chemistry",
      qualification: "M.sc,M.phil,B.Ed,B.A Hindi",
      color: "amber"
    },
    {
      name: "Mr S.Saravanan",
      subject: "Physics",
      experience: "24+ years experience",
      specialization: "Specializes in Quantum Mechanics",
      qualification: "M.sc,M.phil,B.Ed",
      icon: Atom,
      color: "violet"
    },
    {
      name: "Mr S.Ajith Kumar",
      subject: "Maths",
      experience: "8+ years experience",
      specialization: "Specializes in Algebra, Calculus & Geometry",
      qualification: "M.sc,M.phil",
      icon: FlaskConical,
      color: "rose"
    },
  ];

  // Animation variants for text elements
  const textVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  // Animation variants for tutor cards
  const cardVariants = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, type: 'spring', stiffness: 80 } },
    hover: { scale: 1.03, boxShadow: "0 8px 32px rgba(0,0,0,0.15)", transition: { duration: 0.2 } }
  };

  return (
    <div>
      <CoursesHero />
      
      {/* Subject Focus Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeader
            title="Our Core Subjects"
            subtitle="Specialized programs designed for mastery in each discipline"
          />
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Subjects Navigation */}
            <div className="w-full lg:w-1/5">
              <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <div className="p-5 bg-gray-900">
                  <h2 className="text-xl font-bold text-white">All Subjects</h2>
                </div>
                <ul className="divide-y divide-gray-200">
                  {subjects.map((subject) => (
                    <motion.li 
                      key={subject.name}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => setActiveSubject(subject.name)}
                        className={`w-full text-left p-4 flex items-center transition-colors ${activeSubject === subject.name ? 
                          `${subject.color} text-white` : 
                          'hover:bg-gray-50 text-gray-700'}`}
                      >
                        <div className={`w-8 h-8 rounded-md ${activeSubject === subject.name ? 
                          'bg-white/20' : subject.color + '/20'} flex items-center justify-center mr-3`}>
                          <subject.icon className={`w-4 h-4 ${activeSubject === subject.name ? 
                            'text-white' : subject.color.replace('bg-', 'text-')}`} />
                        </div>
                        <span className="font-medium">{subject.name}</span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Subject Details */}
            <div className="w-full lg:w-4/5">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={activeSubject}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
                >
                  {/* Subject Header with Image */}
                  <div className="relative h-64 sm:h-96 lg:h-[500px] w-full overflow-hidden">
                    <img 
                      src={subjectImages[activeSubjectData.name as keyof typeof subjectImages]}
                      alt={activeSubjectData.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 rounded-lg ${activeSubjectData.color} flex items-center justify-center mr-4`}>
                          <activeSubjectData.icon className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">{activeSubjectData.name} Program</h2>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Description */}
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Program Description</h3>
                        <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                          {activeSubjectData.description}
                        </div>
                      </div>

                      {/* Highlights */}
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Key Highlights</h3>
                        <ul className="space-y-3">
                          {activeSubjectData.highlights.map((highlight, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start"
                            >
                              <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-3 ${activeSubjectData.color}`}></span>
                              <span className="text-gray-700">{highlight}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <button className={`${activeSubjectData.color} hover:opacity-90 text-white py-3 px-8 rounded-lg font-medium text-lg transition-opacity shadow-md`}>
                        Enroll in {activeSubjectData.name} Program
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Expert Tutors Section */}
      <section className="py-24 bg-gradient-to-b from-[#0F172A] to-[#1E293B] text-white relative overflow-hidden">
        {/* Background Glow Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', stiffness: 80 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-black tracking-tight mb-4">Our Expert Tutors</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-semibold">
              Meet the dedicated educators shaping futures with expertise and passion.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center"
          >
            {tutors.map((tutor, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="initial"
                whileInView="animate"
                whileHover="hover"
                viewport={{ once: true }}
                className="relative bg-[#1E293B]/60 backdrop-blur-xl rounded-xl p-8 border border-[#334155]/50 overflow-hidden max-w-md w-full"
                style={{ perspective: 1500 }}
              >
                {/* Animated Border Glow */}
                <motion.div
                  className={`absolute inset-0 border-2 border-${tutor.color}-500/30 rounded-xl`}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <div className="relative z-10">
                  <motion.h3
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    className="text-3xl font-black text-white mb-2"
                  >
                    {tutor.name}
                  </motion.h3>
                  <motion.span
                    variants={textVariants}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    className={`inline-block px-3 py-1 text-sm font-bold bg-${tutor.color}-500/20 text-${tutor.color}-200 rounded-full mb-4`}
                  >
                    {tutor.subject}
                  </motion.span>

                  <div className="space-y-3 text-gray-300">
                    <motion.p
                      variants={textVariants}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      className="flex items-start"
                    >
                      <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-2 bg-${tutor.color}-500`}></span>
                      <span className="font-semibold">{tutor.experience}</span>
                    </motion.p>
                    <motion.p
                      variants={textVariants}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      className="flex items-start"
                    >
                      <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-2 bg-${tutor.color}-500`}></span>
                      <span className="font-semibold">{tutor.specialization}</span>
                    </motion.p>
                    <motion.p
                      variants={textVariants}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      className="flex items-start"
                    >
                      <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-2 bg-${tutor.color}-500`}></span>
                      <span className="font-semibold">{tutor.qualification}</span>
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <LearningMethodology />
    </div>
  );
};

export default TuitionCourses;