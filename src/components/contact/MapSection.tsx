import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../shared/SectionHeader';

const MapSection = () => {
  return (
    <section className="section bg-gray-50">
      <div className="container-custom">
        <SectionHeader
          title="Visit Our Center"
          subtitle="We're conveniently located in the heart of the city."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          {/* In a real application, you would use an actual map component */}
          <div className="aspect-w-16 aspect-h-9 relative">
            <img 
              src="https://images.pexels.com/photos/1036657/pexels-photo-1036657.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Map location" 
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="bg-white p-6 rounded-lg max-w-md text-center">
                <h3 className="text-xl font-semibold mb-2">Vivekanandar Tuition Center</h3>
                <p className="text-gray-600">
                  123 Education Street, Knowledge City<br />
                  Chennai 600001, Tamil Nadu<br />
                  India
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;