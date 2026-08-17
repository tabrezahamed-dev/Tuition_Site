import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import Button from '../ui/Button';

interface TutorCardProps {
  name: string;
  subject: string;
  experience: string;
  specialization: string;
  image: string;
  bio: string;
  linkedIn?: string;
  delay: number;
}

const TutorCard: React.FC<TutorCardProps> = ({
  name,
  subject,
  experience,
  specialization,
  image,
  bio,
  linkedIn,
  delay
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true, margin: "-100px" }}
        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
      >
        <img 
          src={image} 
          alt={name} 
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-1">{name}</h3>
          <p className="text-primary-600 mb-3">{subject} Expert</p>
          
          <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
            <div>
              <p className="text-gray-500">Experience</p>
              <p className="font-medium">{experience}</p>
            </div>
            <div>
              <p className="text-gray-500">Specialization</p>
              <p className="font-medium">{specialization}</p>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            fullWidth
            onClick={() => setShowModal(true)}
          >
            Know More
          </Button>
        </div>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <img 
                  src={image} 
                  alt={name} 
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div>
                  <p className="text-primary-600 text-lg mb-2">{subject} Expert</p>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-gray-500 text-sm">Experience</p>
                      <p className="font-medium">{experience}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Specialization</p>
                      <p className="font-medium">{specialization}</p>
                    </div>
                  </div>
                  {linkedIn && (
                    <a 
                      href={linkedIn} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary-600 hover:text-primary-700"
                    >
                      <ExternalLink size={16} className="mr-1" />
                      LinkedIn Profile
                    </a>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-3">About</h4>
                <p className="text-gray-700">{bio}</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default TutorCard;