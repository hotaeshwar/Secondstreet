import React, { useState, useEffect } from 'react';

const Navbar = ({ setCurrentPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [financeDropdownOpen, setFinanceDropdownOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, page) => {
    e.preventDefault();
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setFinanceDropdownOpen(false);
    
    // Update URL hash and scroll to section
    window.location.hash = page;
    const element = document.getElementById(page);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSublinkClick = (e, subpage) => {
    e.preventDefault();
    console.log('Navigating to:', subpage);
    setCurrentPage(subpage);
    setMobileMenuOpen(false);
    setFinanceDropdownOpen(false);
    
    // Update URL hash and scroll to section
    window.location.hash = subpage;
    const element = document.getElementById(subpage);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const leftLinks = [
    { name: 'HOME', page: 'home' },
    { name: 'INVENTORY', page: 'inventory' }
  ];

  const rightLinks = [
    { 
      name: 'FINANCE', 
      page: 'finance',
      sublinks: [
        { name: 'CAR LOAN CALCULATOR', page: 'car-loan-calculator' },
        { name: 'CREDIT CHECK', page: 'credit-check' }
      ]
    },
    { name: 'CAR FINDER', page: 'carfinder' },
    { name: 'ABOUT US', page: 'about' }
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'py-2 shadow-md bg-white' 
            : 'py-4 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-between">
            {/* Left Links */}
            <div className="flex items-center gap-8 lg:gap-10 flex-1 justify-end pr-8">
              {leftLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.page}`}
                  onClick={(e) => handleNavClick(e, link.page)}
                  className="relative text-sm lg:text-base font-bold tracking-wide group cursor-pointer transition-colors duration-200 text-black hover:text-red-600"
                >
                  {link.name}
                  
                  {/* Clean underline animation */}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* Center Logo */}
            <div className="flex items-center justify-center mx-4 lg:mx-8">
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, 'home')}
                className="group cursor-pointer"
              >
                <img 
                  src="/media/logo.png" 
                  alt="Second Street Logo" 
                  className={`transition-all duration-300 transform group-hover:scale-105 ${
                    scrolled 
                      ? 'h-[70px] md:h-[85px] lg:h-[100px]' 
                      : 'h-[85px] md:h-[100px] lg:h-[115px]'
                  }`}
                />
              </a>
            </div>

            {/* Right Links */}
            <div className="flex items-center gap-8 lg:gap-10 flex-1 justify-start pl-8">
              {rightLinks.map((link) => (
                <div key={link.name} className="relative">
                  {link.sublinks ? (
                    // Finance with dropdown
                    <div
                      onMouseEnter={() => setFinanceDropdownOpen(true)}
                      onMouseLeave={() => setFinanceDropdownOpen(false)}
                    >
                      <span
                        className="relative text-sm lg:text-base font-bold tracking-wide group cursor-pointer transition-colors duration-200 flex items-center gap-1 text-black hover:text-red-600"
                      >
                        {link.name}
                        <svg 
                          className={`w-4 h-4 transition-transform duration-200 ${financeDropdownOpen ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        
                        {/* Clean underline animation */}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-200 group-hover:w-full"></span>
                      </span>

                      {/* Dropdown Menu */}
                      <div 
                        className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 ${
                          financeDropdownOpen 
                            ? 'opacity-100 visible translate-y-0' 
                            : 'opacity-0 invisible -translate-y-2'
                        }`}
                      >
                        {link.sublinks.map((sublink) => (
                          <a
                            key={sublink.name}
                            href={`#${sublink.page}`}
                            onClick={(e) => handleSublinkClick(e, sublink.page)}
                            className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all duration-200 border-b border-gray-100 last:border-0"
                          >
                            {sublink.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // Regular links (CAR FINDER, ABOUT US)
                    <a
                      href={`#${link.page}`}
                      onClick={(e) => handleNavClick(e, link.page)}
                      className="relative text-sm lg:text-base font-bold tracking-wide group cursor-pointer transition-colors duration-200 text-black hover:text-red-600"
                    >
                      {link.name}
                      
                      {/* Clean underline animation */}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-200 group-hover:w-full"></span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="group cursor-pointer"
            >
              <img 
                src="/media/logo.png" 
                alt="Second Street Logo" 
                className={`transition-all duration-300 ${
                  scrolled ? 'h-[60px] md:h-[70px]' : 'h-[70px] md:h-[85px]'
                }`}
              />
            </a>

            {/* Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg transition-all duration-200 text-black hover:bg-black/10"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M6 18L18 6M6 6l12 12" 
                  />
                ) : (
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4 6h16M4 12h16M4 18h16" 
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`fixed left-0 right-0 z-40 lg:hidden transition-all duration-200 ${
          mobileMenuOpen 
            ? 'opacity-100 translate-y-0 visible' 
            : 'opacity-0 -translate-y-2 invisible'
        }`}
        style={{ top: scrolled ? '60px' : '80px' }}
      >
        <div className="bg-white shadow-lg border-t border-gray-100">
          <div className="container mx-auto px-4 py-2">
            <div className="flex flex-col">
              {allLinks.map((link) => (
                <div key={link.name}>
                  {link.sublinks ? (
                    // Finance with sublinks in mobile
                    <>
                      <div className="py-3 px-4 font-bold text-sm text-gray-800 border-b border-gray-100">
                        {link.name}
                      </div>
                      {link.sublinks.map((sublink) => (
                        <a
                          key={sublink.name}
                          href={`#${sublink.page}`}
                          onClick={(e) => handleSublinkClick(e, sublink.page)}
                          className="block py-3 pl-8 pr-4 text-sm font-semibold text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                        >
                          {sublink.name}
                        </a>
                      ))}
                    </>
                  ) : (
                    // Regular mobile links
                    <a
                      href={`#${link.page}`}
                      onClick={(e) => handleNavClick(e, link.page)}
                      className="block py-3 px-4 text-sm font-bold text-gray-800 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                    >
                      {link.name}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/20 z-30 lg:hidden transition-all duration-200 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      ></div>
    </>
  );
};

export default Navbar;