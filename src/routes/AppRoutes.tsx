import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import SoapProducts from '../pages/SoapProducts';
import TuitionCourses from '../pages/TuitionCourses';
import Contact from '../pages/Contact';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/soap-products" element={<SoapProducts />} />
      <Route path="/courses" element={<TuitionCourses />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default AppRoutes;