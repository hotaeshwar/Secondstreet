import React, { useState, useEffect } from 'react';

const HomeScreen = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    minYear: '',
    maxYear: ''
  });

  // Image slider images - replace with your actual image paths
  const slides = [
    '/media/ciaz.png',
    '/media/civic.jpg',
    '/media/creata.png'
  ];

  // Effect to trigger animation on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Smooth scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search data:', formData);
    // Add your search logic here
  };

  // Sample data for dropdowns
  const makes = ['Toyota', 'Honda', 'Maruti', 'Hyundai', 'Ford', 'Chevrolet'];
  const models = ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon'];
  const years = Array.from({ length: 30 }, (_, i) => 2025 - i);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Images Carousel - Changed from fixed to absolute */}
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 z-0 transform scale-105 transition-all duration-1000 ${
            isVisible && currentSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transition: 'opacity 1.2s ease-in-out' }}
        >
          <img
            src={slide}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/40"></div>
        </div>
      ))}

      {/* Slider Indicators - Changed from fixed to absolute */}
      <div className="absolute bottom-12 sm:bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 hover:scale-125 ${
              index === currentSlide 
                ? 'bg-red-600 w-8 sm:w-10 md:w-12 shadow-lg shadow-red-600/50' 
                : 'bg-white/40 w-1.5 sm:w-2 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content Overlay - Centered - Changed from fixed to absolute */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6 md:px-8">
        
        {/* Search Form Container */}
        <div 
          className={`w-full max-w-6xl transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 transform translate-y-0 scale-100' 
              : 'opacity-0 transform translate-y-12 scale-95'
          }`}
          style={{ 
            transform: `translateY(${scrollY * 0.15}px)`,
            transition: 'opacity 1s ease-out, transform 1s ease-out'
          }}
        >
          {/* Slim Glassmorphic Container */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl hover:shadow-red-600/20 transition-all duration-500">
            
            {/* Welcome Text Inside Box */}
            <div 
              className={`text-center mb-6 sm:mb-8 transition-all duration-1000 ${
                isVisible 
                  ? 'opacity-100 transform translate-y-0' 
                  : 'opacity-0 transform translate-y-8'
              }`}
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-wide">
                <span className="text-white drop-shadow-lg">WELCOME TO </span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-600 to-red-700 drop-shadow-lg font-normal">
                  Second Street
                </span>
              </h1>
            </div>

            {/* Search Input */}
            <div className="mb-4 sm:mb-5">
              <input
                type="text"
                placeholder="Find Your Car (Year Make Model)"
                className="w-full px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white/20 focus:border-red-600/50 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-white/15"
              />
            </div>

            {/* Filters Grid */}
            <form 
              onSubmit={handleSearch} 
              className={`grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 transition-all duration-1000 delay-300 ${
                isVisible 
                  ? 'opacity-100 transform translate-y-0' 
                  : 'opacity-0 transform translate-y-8'
              }`}
            >
              {/* Make Dropdown */}
              <div className="relative group">
                <select
                  name="make"
                  value={formData.make}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base font-medium rounded-lg bg-white text-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-600 focus:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-gray-50 hover:-translate-y-0.5"
                >
                  <option value="">MAKE</option>
                  {makes.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Model Dropdown */}
              <div className="relative group">
                <select
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base font-medium rounded-lg bg-white text-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-600 focus:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-gray-50 hover:-translate-y-0.5"
                >
                  <option value="">MODEL</option>
                  {models.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Min Year Dropdown */}
              <div className="relative group">
                <select
                  name="minYear"
                  value={formData.minYear}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base font-medium rounded-lg bg-white text-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-600 focus:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-gray-50 hover:-translate-y-0.5"
                >
                  <option value="">MIN YEAR</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Max Year Dropdown */}
              <div className="relative group">
                <select
                  name="maxYear"
                  value={formData.maxYear}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base font-medium rounded-lg bg-white text-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-600 focus:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-gray-50 hover:-translate-y-0.5"
                >
                  <option value="">MAX YEAR</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-300 group-hover:rotate-180">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="xs:col-span-2 md:col-span-3 lg:col-span-1 relative overflow-hidden group bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:via-red-800 hover:to-red-900 text-white font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-lg transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 active:scale-95 text-xs sm:text-sm md:text-base shadow-xl hover:shadow-2xl hover:shadow-red-600/60"
              >
                {/* Animated shine effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></span>
                
                {/* Button ripple effect */}
                <span className="absolute inset-0 rounded-lg bg-white/0 group-hover:bg-white/10 transition-all duration-300"></span>
                
                {/* Button text */}
                <span className="relative flex items-center justify-center gap-2">
                  <span className="tracking-wider">SEARCH</span>
                  <svg 
                    className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Decorative Elements - Changed from fixed to absolute */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-16 sm:h-20 md:h-24 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-5 transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      ></div>
      <div 
        className={`absolute -bottom-4 right-0 w-1/2 sm:w-2/5 md:w-1/3 lg:w-1/4 h-20 sm:h-24 md:h-32 bg-gradient-to-tl from-red-600/30 via-red-600/10 to-transparent rounded-full blur-3xl z-5 transition-all duration-1000 delay-300 animate-pulse ${
          isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-75'
        }`}
      ></div>
      <div 
        className={`absolute -top-10 -left-10 w-1/3 sm:w-1/4 md:w-1/5 h-32 sm:h-40 md:h-48 bg-red-600/10 rounded-full blur-3xl z-5 transition-all duration-1000 delay-500 animate-pulse ${
          isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-75'
        }`}
      ></div>
    </div>
  );
};

export default HomeScreen;