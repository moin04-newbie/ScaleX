import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import profileImage from '../assets/me2.jpeg'

const CenteredNavbar = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      // Hide navbar when scrolling down past the hero section (viewport height)
      if (currentScrollY > viewportHeight * 0.8) {
        setIsVisible(false);
      } else {
        // Show navbar when at top or scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`fixed top-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
    }`}>
      <div className="bg-gray-900/90 backdrop-blur-md rounded-full px-40 py-4 flex items-center justify-between gap-12 border border-gray-700/50 shadow-lg">
        {/* Logo/Home Button */}
        <Link to="/" className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center hover:opacity-80 transition-opacity flex-shrink-0">
          <img 
            src={profileImage} 
            alt="ScaleXStudio" 
            className="w-full h-full object-cover rounded-full"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-10 flex-1 justify-center">
          <Link 
            to="/" 
            className={`text-base font-medium transition-colors ${
              location.pathname === '/' ? 'text-white' : 'text-white/70 hover:text-white'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/projects" 
            className={`text-base font-medium transition-colors ${
              location.pathname === '/projects' ? 'text-white' : 'text-white/70 hover:text-white'
            }`}
          >
            Work
          </Link>
          <a 
            href="#about" 
            className="text-base font-medium text-white/70 hover:text-white transition-colors"
          >
            About
          </a>
          <a 
            href="#scalexstudio@gmail.com" 
            className="text-base font-medium text-white/70 hover:text-white transition-colors"
          >
            Contact 
          </a>
        </div>

        {/* Contact Email Button */}
        <a 
          href="mailto:scalexstudio@gmail.com" 
          className="bg-white text-gray-900 text-base font-medium px-6 py-3 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors whitespace-nowrap flex-shrink-0"
        >
          scalexstudio@gmail.com
        </a>
      </div>
    </nav>
  )
}

export default CenteredNavbar

