import React, { useState } from 'react';
import ContactModal from './ContactModal';

const CreditApplication = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    salutation: '',
    maritalStatus: '',
    birthDate: '',
    previousBankruptcy: '',
    previousRepossession: '',
    coSignerAvailable: '',
    creditRating: '',
    vehicleSearch: '',
    agreeTerms: false,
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
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-32 sm:pt-36 lg:pt-40 pb-8">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Left Column - Form (2/3 width) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 lg:p-10">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Apply For Credit
                </h1>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  Get approved from home!
                </h2>
                <p className="text-base text-gray-700">
                  Please fill out the secure credit application below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Personal Information Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-5">
                    Personal Information
                  </h3>

                  <div className="space-y-4">
                    {/* First Name & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="First Name"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Last Name"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Phone"
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Salutation & Marital Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <select
                          name="salutation"
                          value={formData.salutation}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                        >
                          <option value="">Salutation</option>
                          <option value="mr">Mr.</option>
                          <option value="mrs">Mrs.</option>
                          <option value="ms">Ms.</option>
                          <option value="dr">Dr.</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <div className="relative">
                        <select
                          name="maritalStatus"
                          value={formData.maritalStatus}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                        >
                          <option value="">Marital Status</option>
                          <option value="single">Single</option>
                          <option value="married">Married</option>
                          <option value="divorced">Divorced</option>
                          <option value="widowed">Widowed</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Birth Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          name="birthDate"
                          value={formData.birthDate}
                          onChange={handleInputChange}
                          placeholder="Birth Date"
                          onFocus={(e) => e.target.type = 'date'}
                          onBlur={(e) => !e.target.value && (e.target.type = 'text')}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Other Information Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-5">
                    Other information
                  </h3>

                  <div className="space-y-5">
                    {/* Previous Bankruptcy & Previous Repossession */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Previous Bankruptcy?
                        </label>
                        <div className="relative">
                          <select
                            name="previousBankruptcy"
                            value={formData.previousBankruptcy}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                          >
                            <option value="">Bankruptcy</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Previous Repossession?
                        </label>
                        <div className="relative">
                          <select
                            name="previousRepossession"
                            value={formData.previousRepossession}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                          >
                            <option value="">Repossession</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Co-signer Available & Credit Rating */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Is Co-signer Available?
                        </label>
                        <div className="relative">
                          <select
                            name="coSignerAvailable"
                            value={formData.coSignerAvailable}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                          >
                            <option value="">Is Co-signer Available?</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Please rate your credit
                        </label>
                        <div className="relative">
                          <select
                            name="creditRating"
                            value={formData.creditRating}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 pr-10 bg-white border border-gray-300 rounded text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-700"
                          >
                            <option value="">Rate Your Credit</option>
                            <option value="excellent">Excellent (750+)</option>
                            <option value="good">Good (700-749)</option>
                            <option value="fair">Fair (650-699)</option>
                            <option value="poor">Poor (Below 650)</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Choose Your Vehicle Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-5">
                    Choose Your Vehicle
                  </h3>

                  <div className="space-y-4">
                    <input
                      type="text"
                      name="vehicleSearch"
                      value={formData.vehicleSearch}
                      onChange={handleInputChange}
                      placeholder="Search (Year Make Model)"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded text-base placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Terms Agreement */}
                <div className="space-y-4">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    I agree that by submitting this application, I authorize and give this dealership, as well as any potential financing source this dealership presents this application to, my consent to obtain my credit report from any credit reporting agency used to complete an investigation of my credit.
                  </p>
                  <p className="text-sm text-gray-700 font-semibold">
                    Disclaimer: By submitting this application, you authorize us to run your credit report.
                  </p>
                </div>

                {/* reCAPTCHA */}
                <div className="flex items-start justify-between p-4 border border-gray-300 rounded-md bg-gray-50">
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
                  className="w-full sm:w-auto px-10 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                  Get Approved
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Info Card (1/3 width) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 lg:sticky lg:top-40">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Online Credit Application
              </h2>
              <p className="text-base text-gray-700 mb-6">
                Need help filling out your application? We would be happy to help you.
              </p>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="w-full bg-black text-white font-semibold py-3 px-6 rounded hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
};

export default CreditApplication;