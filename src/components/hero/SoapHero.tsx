import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Leaf, ShoppingBag } from 'lucide-react';

const SoapHero = () => {
  // Heading texts to animate
  const headingTexts = [
    "Handcrafted Soap, Inspired by Nature",
    "Pure Ingredients, Gentle on Skin"
  ];
  
  const [currentHeadingIndex, setCurrentHeadingIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typing effect with loop
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentText = headingTexts[currentHeadingIndex];

    if (isTyping) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length - 1));
        }, 50);
      } else {
        setCurrentHeadingIndex((currentHeadingIndex + 1) % headingTexts.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentHeadingIndex, isTyping]);

  // Cursor variants for blinking effect
  const cursorVariants = {
    blink: {
      opacity: [1, 0],
      transition: {
        repeat: Infinity,
        repeatType: "loop" as const,
        duration: 0.5,
      },
    },
  };

  return (
    <div className="relative pt-20 min-h-[60vh] flex items-center bg-gradient-to-r from-secondary-700 to-secondary-900">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="leafPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0 C20 11.05 11.05 20 0 20 C11.05 20 20 28.95 20 40 C20 28.95 28.95 20 40 20 C28.95 20 20 11.05 20 0" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#leafPattern)" />
        </svg>
      </div>

      <div className="container-custom relative z-10 py-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
              aria-label={headingTexts.join(', ')}
            >
              <span className="inline-block">
                {displayText}
                <motion.span
                  variants={cursorVariants}
                  animate="blink"
                  style={{ display: 'inline-block' }}
                  className="ml-1"
                >
                  |
                </motion.span>
              </span>
            </h1>
            
            {/* Secondary static heading */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl font-semibold text-white/80 mb-6"
            >
              {currentHeadingIndex === 0 ? 
                "Pure Ingredients, Gentle on Skin" : 
                "Handcrafted With Care"}
            </motion.h2>

            <p className="text-lg text-gray-100 mb-6">
              Our SOAP line combines traditional craftsmanship with modern science to create gentle, effective products that care for your skin and the environment. <span className="font-semibold text-green-300">Featuring nourishing coconut oil</span> for deep hydration and skin softness.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary" 
                size="lg"
                icon={<ShoppingBag size={20} />}
              >
                Shop Now
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white font-semibold hover:bg-white/10 lg:gap-2 rounded-xl"
                icon={<Leaf size={20} />}
              >
                Our Ingredients
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative max-w-sm mx-auto">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-xl">
                <img 
                  src="/images/soaphero2.png" 
                  alt="Natural handmade soaps" 
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent-500 text-white p-3 rounded-lg shadow-lg transform rotate-3">
                <p className="font-bold text-base">100% Natural</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SoapHero;