import React, { useState } from 'react';

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    vehicleSearch: '',
    message: '',
    notRobot: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div 
            className="relative bg-white rounded-lg shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white hover:bg-gray-100 transition-all duration-200 group shadow-lg"
              aria-label="Close modal"
            >
              <svg 
                className="w-6 h-6 text-gray-700 group-hover:text-gray-900 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-5 h-full max-h-[95vh] overflow-y-auto">
              
              {/* Left Column - Form (3/5 width) */}
              <div className="lg:col-span-3 bg-gray-100 p-6 sm:p-8 lg:p-10">
                {/* Header Image */}
                <div className="w-full h-40 sm:h-48 rounded-lg overflow-hidden mb-8 bg-gray-800">
                  <img 
                    src="/media/civic.jpg" 
                    alt="Car" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Contact Us Form */}
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
                  Contact Us
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      First Name (required)
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Last Name (required)
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Email (required)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Phone (required)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Vehicle Search */}
                  <div>
                    <input
                      type="text"
                      name="vehicleSearch"
                      value={formData.vehicleSearch}
                      onChange={handleInputChange}
                      placeholder="Search (Year Make Model)"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    ></textarea>
                  </div>

                  {/* reCAPTCHA */}
                  <div className="flex items-start justify-between p-4 border border-gray-300 rounded bg-white">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="notRobot"
                        name="notRobot"
                        checked={formData.notRobot}
                        onChange={handleInputChange}
                        className="w-5 h-5 mt-0.5 border-2 border-gray-300 rounded cursor-pointer focus:ring-2 focus:ring-blue-500 accent-blue-600"
                      />
                      <label htmlFor="notRobot" className="text-sm text-gray-700 cursor-pointer select-none">
                        I'm not a robot
                      </label>
                    </div>
                    <div className="ml-4">
                      <div className="text-xs text-gray-500">
                        <div className="font-medium text-right">reCAPTCHA</div>
                        <div className="flex gap-1 mt-1 whitespace-nowrap">
                          <a href="#" className="hover:underline">Privacy</a>
                          <span>-</span>
                          <a href="#" className="hover:underline">Terms</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-12 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    Send
                  </button>
                </form>
              </div>

              {/* Right Column - Contact Information (2/5 width) */}
              <div className="lg:col-span-2 bg-white p-6 sm:p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h3>

                {/* Phone */}
                <div className="mb-6">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <div>
                      <div className="font-bold text-gray-900 mb-1 text-sm">Phone:</div>
                      <a href="tel:905-874-9494" className="text-gray-700 hover:text-red-600 transition-colors text-sm">
                        905-874-9494
                      </a>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="mb-6">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <div className="font-bold text-gray-900 mb-1 text-sm">Address:</div>
                      <p className="text-gray-700 text-sm">
                        22 Bramsteele Rd, Brampton, Ontario, L6W 1B3
                      </p>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="mb-8">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900 mb-3 text-sm">Business Hours</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-700">Monday-Friday</span>
                          <span className="text-gray-900 font-medium whitespace-nowrap">9:30 AM - 08:00 PM</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-700">Saturday</span>
                          <span className="text-gray-900 font-medium whitespace-nowrap">9:30 AM - 08:00 PM</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-700">Sunday</span>
                          <span className="text-gray-900 font-medium whitespace-nowrap">11:00 AM - 05:30 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Get Directions Button */}
                <button className="w-full bg-black text-white font-semibold py-3 px-4 rounded hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md text-sm">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactModal;