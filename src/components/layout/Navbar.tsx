import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'SOAP Products', path: '/soap-products' },
    { name: 'Courses', path: '/courses' },
    { name: 'Contact', path: '/contact' },
  ];

  // Check if current page is Home or Courses
  const isHomePage = location.pathname === '/';
  const isCoursesPage = location.pathname === '/courses';

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <span className={`text-2xl font-bold ${
            isScrolled 
              ? 'text-primary-600' 
              : isHomePage
                ? 'text-gray-900' // Black text for home page
                : isCoursesPage
                  ? 'text-gray-900' 
                  : 'text-white'
          }`}>
            Vivekanandar Tuition
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-medium transition-colors duration-200 ${
                isScrolled 
                  ? (location.pathname === link.path ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600') 
                  : isHomePage
                    ? (location.pathname === link.path ? 'text-gray-900 font-semibold' : 'text-gray-700 hover:text-gray-900') // Black text for home page
                    : isCoursesPage
                      ? (location.pathname === link.path ? 'text-gray-900 font-semibold' : 'text-gray-700 hover:text-gray-900')
                      : (location.pathname === link.path ? 'text-white font-semibold' : 'text-white hover:text-accent-300')
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className={`btn ${
              isScrolled 
                ? 'btn-primary' 
                : isHomePage
                  ? 'bg-primary-600 text-white hover:bg-primary-700' // Different style for home page
                  : isCoursesPage
                    ? 'bg-white text-gray-900 hover:bg-gray-100'
                    : 'bg-white text-primary-600 hover:bg-accent-50'
            }`}
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? (
            <X className={isScrolled ? 'text-gray-800' : isHomePage ? 'text-gray-900' : isCoursesPage ? 'text-gray-900' : 'text-white'} size={24} />
          ) : (
            <Menu className={isScrolled ? 'text-gray-800' : isHomePage ? 'text-gray-900' : isCoursesPage ? 'text-gray-900' : 'text-white'} size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`absolute top-full left-0 right-0 ${
          isHomePage || isCoursesPage ? 'bg-white' : 'bg-gray-900'
        } shadow-lg md:hidden animate-fade-in text-center`}>
          <div className="container-custom py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block py-2 font-medium text-center ${
                  location.pathname === link.path 
                    ? (isHomePage || isCoursesPage ? 'text-primary-600' : 'text-primary-400') 
                    : (isHomePage || isCoursesPage ? 'text-gray-700 hover:text-gray-900' : 'text-gray-300 hover:text-white')
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`btn w-auto mx-auto text-center ${
                isHomePage || isCoursesPage
                  ? 'bg-primary-600 hover:bg-primary-700 text-white' 
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;