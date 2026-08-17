import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

interface SoapProductCardProps {
  name: string;
  image: string;
  tagline: string;
  ingredients: string[];
  scent: string;
  suitableFor: string;
  price: string;
  delay: number;
}

const SoapProductCard: React.FC<SoapProductCardProps> = ({
  name,
  image,
  tagline,
  ingredients,
  scent,
  suitableFor,
  price,
  delay
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.03, boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 120 }}
      className="w-full max-w-sm mx-auto bg-white rounded-2xl overflow-hidden border border-gray-200"
      viewport={{ once: true, margin: '-50px' }}
    >

      {/* Image */}
      <motion.div className="relative overflow-hidden">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-60 object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, delay: delay + 0.1 }}
        />
        <div className="absolute inset-0 bg-black/10" />
        </motion.div>
      

      {/* Content */}
      <div className="p-6">
        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.2 }}
          className="text-xl font-semibold text-gray-900"
        >
          {name}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.3 }}
          className="text-sm text-gray-500 italic mt-1"
        >
          {tagline}
        </motion.p>

        {/* Ingredients */}
        <motion.div
          className="flex flex-nowrap gap-2 mt-4 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: delay + 0.4 }}
        >
          {ingredients.map((ingredient, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.05, backgroundColor: '#e6f3f3' }}
              transition={{ duration: 0.2 }}
              className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-[10px] font-medium truncate"
            >
              {ingredient}
            </motion.span>
          ))}
        </motion.div>

        {/* Scent and Suitable For */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay + 0.5 }}
          className="grid grid-cols-2 gap-4 mt-5"
        >
          <div className="flex flex-col items-start min-h-[48px]">
            <p className="text-xs text-gray-400 uppercase">Scent Profile</p>
            <p className="text-sm font-medium text-gray-800 truncate">{scent}</p>
          </div>
          <div className="flex flex-col items-start min-h-[48px]">
            <p className="text-xs text-gray-400 uppercase">Suitable For</p>
            <p className="text-sm font-medium text-gray-800 truncate">{suitableFor}</p>
          </div>
        </motion.div>

        {/* Price and Button */}
<motion.div
  initial={{ opacity: 0, y: 15 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay: delay + 0.6 }}
  className="flex items-center justify-between mt-6"
>
  <p className="text-lg font-bold text-gray-900">{price}</p>

  <motion.a
    href={`https://wa.me/919003101223?text=Hi,%20I'm%20interested%20in%20purchasing%20the%20${encodeURIComponent(name)}%20soap.`}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="px-3 py-1.5 flex items-center justify-center bg-teal-600 text-white rounded-lg font-medium text-xs"
  >
    <ShoppingBag size={16} className="mr-1.5" />
    Add to Cart
  </motion.a>
</motion.div>

      </div>
    </motion.div>
  );
};

export default SoapProductCard;