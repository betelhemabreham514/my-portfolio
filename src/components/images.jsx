import React, { useState, useEffect } from 'react';
import img1 from "../images/Bety.png";
import img2 from "../images/Betyy.png";
import img3 from "../images/final.png";
import img4 from "../images/bety5.png"

function Images() {
  const images = [img1, img2, img3,img4];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) {
        changeImage();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const changeImage = (direction = 'next') => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      } else {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
      }
      setIsTransitioning(false);
    }, 500);
  };

  const imageDetails = [
    "Hi, I'm Betelhem Abreham—a second-year IT student passionate about front-end development and purposeful tech.",
    "I'm learning C++, HTML, CSS, and JavaScript while using my skills to grow, give back, and build a better future.",
    "My goal is to create meaningful digital experiences that make a difference—one line of code at a time."
  ];

  return (
    <section
      className="min-h-screen w-full flex flex-col items-center justify-center py-16 px-4 sm:px-8 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden"
      id="images"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-main-color rounded-full filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-main-color rounded-full filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl">
        <h2 className="text-4xl sm:text-6xl font-bold text-center mb-12 text-white">
          My <span className="text-main-color">Visual</span> Journey
        </h2>

        <div 
          className="flex flex-col lg:flex-row gap-12 items-center justify-center w-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Image container with navigation arrows */}
          <div className="relative w-full lg:w-1/2 max-w-2xl">
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-2xl border-4 border-gray-700 bg-gray-800">
              <img 
                src={images[currentIndex]} 
                alt={`Betelhem ${currentIndex + 1}`} 
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out transform ${
                  isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
              />
            </div>
            
            {/* Navigation arrows */}
            <button
              onClick={() => changeImage('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => changeImage('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Content panel */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="bg-gray-800 bg-opacity-60 backdrop-blur-lg rounded-2xl p-8 border border-gray-700 shadow-xl">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-main-color">
                Moment {currentIndex + 1} <span className="text-gray-400 text-lg">/ {images.length}</span>
              </h3>
              <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
                {imageDetails[currentIndex]}
              </p>
              
              {/* Progress indicators */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-8">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentIndex(index);
                      setIsTransitioning(true);
                      setTimeout(() => setIsTransitioning(false), 500);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index ? 'w-8 bg-main-color' : 'w-4 bg-gray-600 hover:bg-gray-500'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => changeImage('next')}
                className="px-8 py-3 bg-main-color hover:bg-main-color-dark rounded-lg text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-main-color/30 flex items-center mx-auto lg:mx-0"
              >
                Next Moment
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 text-sm">
        Scroll down to continue your journey
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto mt-2 animate-bounce" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M15.707 4.293a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 011.414-1.414L10 8.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </div>
    </section>
  );
}

export default Images;