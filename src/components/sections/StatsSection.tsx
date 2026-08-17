import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';
import SectionHeader from '../shared/SectionHeader';
import { Users, Award, Repeat, GraduationCap } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
  color: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, value, suffix = "", label, color, delay }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-xl p-6 shadow-md text-center"
    >
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${color} text-white mb-4`}>
        {icon}
      </div>
      <h3 className="text-4xl font-bold mb-2">
        {isInView ? (
          <CountUp 
            end={value} 
            duration={2.5} 
            suffix={suffix}
            separator=","
          />
        ) : (
          '0'
        )}
      </h3>
      <p className="text-gray-600">{label}</p>
    </motion.div>
  );
};

const StatsSection = () => {
  const stats = [
    {
      icon: <Users size={24} />,
      value: 1500,
      suffix: "+",
      label: "Students Taught",
      color: "bg-primary-600"
    },
    {
      icon: <Award size={24} />,
      value: 200,
      suffix: "+",
      label: "Academic Toppers",
      color: "bg-secondary-600"
    },
    {
      icon: <Repeat size={24} />,
      value: 98,
      suffix: "%",
      label: "Retention Rate",
      color: "bg-accent-500"
    },
    {
      icon: <GraduationCap size={24} />,
      value: 30,
      suffix: "+",
      label: "Subject Experts",
      color: "bg-green-600"
    }
  ];

  return (
    <section className="section bg-primary-50">
      <div className="container-custom">
        <SectionHeader
          title="Success by the Numbers"
          subtitle="Our achievements reflect our commitment to educational excellence."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              color={stat.color}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;