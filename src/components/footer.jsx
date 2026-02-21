import React, { useState } from 'react';

function Footer() {
  const [isHovered, setIsHovered] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const UpArrowIcon = () => (
    <svg
      className={`w-6 h-6 ml-2 transition-all duration-300 ${isHovered ? 'translate-y-[-4px]' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  );

  const socialLinks = [
    { name: 'LinkedIn', url: '#' },
    { name: 'GitHub', url: '#' },
    { name: 'Twitter', url: '#' },
    { name: 'Instagram', url: '#' },
  ];

  return (
    <footer className="bg-second-bg-color text-text-color py-12 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-4">Betelhem Abreham</h3>
            <p className="text-lg mb-4">Creating digital experiences that matter</p>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.url}
                  className="w-10 h-10 rounded-full bg-bg-color flex items-center justify-center hover:bg-main-color hover:text-bg-color transition-colors duration-300"
                  aria-label={link.name}
                >
                  <span className="sr-only">{link.name}</span>
                  <i className={`fab fa-${link.name.toLowerCase()} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-lg mb-6">© {new Date().getFullYear()} All rights reserved</p>
            <button
              onClick={scrollToTop}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="inline-flex items-center px-6 py-3 bg-main-color text-bg-color rounded-full font-medium hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Back to Top
              <UpArrowIcon />
            </button>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t border-gray-700 text-center">
          <p className="text-sm">Designed and built with ❤️ by Betelhem Abreham</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;