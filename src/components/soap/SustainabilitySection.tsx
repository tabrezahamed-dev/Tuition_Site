import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';
import { Leaf, Recycle, Heart, Droplets } from 'lucide-react';

interface SustainabilityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const SustainabilityCard: React.FC<SustainabilityCardProps> = ({
  icon,
  title,
  description,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, delay, type: 'spring', stiffness: 80 }}
      viewport={{ once: true, margin: '-100px' }}
      className="group bg-white/90 backdrop-blur-xl border border-green-100 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 ease-out relative overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-100 opacity-20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-teal-200 opacity-20 rounded-full blur-2xl z-0" />

      {/* Icon */}
      <div className="z-10 relative flex items-center justify-center w-16 h-16 rounded-full bg-green-50 group-hover:bg-green-100 text-green-600 transition-all duration-300 shadow-inner">
        <motion.div
          whileInView={{ scale: [0.8, 1.1, 1], opacity: [0, 0.6, 1] }}
          transition={{ delay: delay + 0.2, duration: 0.6, type: 'spring' }}
        >
          {icon}
        </motion.div>
      </div>

      {/* Title & Description */}
      <div className="z-10 relative mt-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const SustainabilitySection = () => {
  const features = [
    {
      icon: <Leaf size={26} />,
      title: 'Zero Chemicals',
      description:
        'Our soaps are free from harsh chemicals, parabens, sulfates, and artificial colors.',
    },
    {
      icon: <Recycle size={26} />,
      title: 'Biodegradable Packaging',
      description:
        'All our packaging materials are eco-friendly and fully biodegradable.',
    },
    {
      icon: <Droplets size={26} />,
      title: 'Locally Sourced Oils',
      description:
        'We use oils and ingredients sourced from local farmers to reduce our carbon footprint.',
    },
    {
      icon: <Heart size={26} />,
      title: 'Not Tested on Animals',
      description:
        'We are proud to be cruelty-free. Our products are never tested on animals.',
    },
  ];

  return (
    <section className="section bg-gradient-to-br from-green-50 via-white to-green-100 relative overflow-hidden">
      {/* Floating ambient elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-100/30 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-emerald-200/40 blur-[80px] rounded-full -z-10" />

      <div className="container-custom relative z-10">
        <SectionHeader
          title="Our Commitment to Sustainability"
          subtitle="At Vivekanandar Tuition, we create products that are good for you and gentle on the planet."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature, index) => (
            <SustainabilityCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
