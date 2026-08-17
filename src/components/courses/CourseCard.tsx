import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Clock, Users, BookOpen, ChevronRight } from 'lucide-react';

interface CourseCardProps {
  title: string;
  level: string;
  description: string;
  duration: string;
  students: string;
  subjects: string[];
  image: string;
  delay: number;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  level,
  description,
  duration,
  students,
  subjects,
  image,
  delay
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, margin: "-100px" }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-0 right-0 bg-primary-600 text-white px-3 py-1 text-sm font-medium">
          {level}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {subjects.map((subject, index) => (
            <span 
              key={index} 
              className="bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-sm"
            >
              {subject}
            </span>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-6 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock size={16} className="mr-2" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center">
            <Users size={16} className="mr-2" />
            <span>{students}</span>
          </div>
        </div>
        
        <Button 
          variant="primary"
          fullWidth
          icon={<BookOpen size={16} />}
        >
          View Course Details
        </Button>
      </div>
    </motion.div>
  );
};

export default CourseCard;