import React, { useRef, useState } from 'react';
import SectionHeader from '../shared/SectionHeader';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface TestimonialProps {
  quote: string;
  name: string;
  role: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ quote, name, role, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
      className="relative h-full"
    >
      <div className="relative h-full bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100/50 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500"></div>
        <div className="absolute top-6 right-6 text-blue-100/20">
          <Quote size={60} />
        </div>

        <div className="p-6 flex flex-col h-full">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{name}</h3>
            <p className="text-sm font-medium text-gray-500">{role}</p>
          </div>

          <div className="flex-grow">
            <p className="text-gray-700 text-base italic leading-relaxed">{quote}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Vivekanandar tuition transformed my daughter's learning journey. The personalized approach and structured methodology elevated her performance in Mathematics and Science.",
      name: "Pooja",
      role: "Parent of 9th Grade Student",
    },
    {
      quote: "Vivekanandar Tuition’s focused coaching and regular assessments were instrumental in building my confidence and tracking my progress.",
      name: "Vijay Varadhan",
      role: "12th Cbse Student",
    },
    {
      quote: "The small batch sizes at Vivekanandar Tution ensure tailored attention, significantly boosting my child’s academic performance across all subjects.",
      name: "Anu",
      role: "Parent of 7th Grade Student",
    },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-gray-100 overflow-hidden font-['Inter']">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <SectionHeader
            title="Voices of Excellence"
            subtitle="Discover the impact of Vivekanandar Tuition through our community’s stories."
            centered
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative mt-12"
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ 
              clickable: true,
              el: '.testimonial-pagination',
              bulletClass: 'testimonial-bullet',
              bulletActiveClass: 'testimonial-bullet-active'
            }}
            autoplay={{ 
              delay: 5000, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true 
            }}
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <TestimonialCard {...testimonial} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center mt-6">
            <div className="testimonial-pagination flex gap-2"></div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .testimonial-bullet {
          width: 8px;
          height: 8px;
          background: #D1D5DB;
          border-radius: 50%;
          margin: 0 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .testimonial-bullet-active {
          width: 24px;
          height: 8px;
          background: linear-gradient(90deg, #1E3A8A, #10B981);
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;