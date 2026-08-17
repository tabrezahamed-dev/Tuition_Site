import React, { useEffect } from 'react';
import HomeHero from '../components/hero/HomeHero';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import SubjectsSection from '../components/sections/SubjectsSection';
import HallOfFame from '../components/sections/HallOfFame';
import Testimonials from '../components/sections/Testimonials';
import StatsSection from '../components/sections/StatsSection';
import DemoCTA from '../components/sections/DemoCTA';

const Home = () => {
  useEffect(() => {
    document.title = 'Vivekanandar Tuition - Elite Learning for Every Child';
  }, []);

  return (
    <div>
      <HomeHero />
      <WhyChooseUs />
      <SubjectsSection />
      <HallOfFame />
      <StatsSection />
      <Testimonials />
      <DemoCTA />
    </div>
  );
};

export default Home;