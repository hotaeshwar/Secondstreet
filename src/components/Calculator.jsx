import React, { useState } from 'react';

const Calculator = () => {
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    paymentFrequency: 'monthly',
    vehiclePrice: '',
    downPayment: '',
    yourTrade: '',
    monthTerm: '36',
    interestRate: '',
    titleRegistrationFee: '',
    startDate: today,
    includeSalesTax: false
  });

  const [results, setResults] = useState({
    estimatedPayment: 0,
    msrp: 0,
    costOfBorrowing: 0,
    totalObligation: 0
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleReset = () => {
    setFormData({
      paymentFrequency: 'monthly',
      vehiclePrice: '',
      downPayment: '',
      yourTrade: '',
      monthTerm: '36',
      interestRate: '',
      titleRegistrationFee: '',
      startDate: today,
      includeSalesTax: false
    });
    setResults({
      estimatedPayment: 0,
      msrp: 0,
      costOfBorrowing: 0,
      totalObligation: 0
    });
  };

  const calculateLoan = () => {
    const price = parseFloat(formData.vehiclePrice) || 0;
    const downPayment = parseFloat(formData.downPayment) || 0;
    const trade = parseFloat(formData.yourTrade) || 0;
    const interestRate = parseFloat(formData.interestRate) || 0;
    const months = parseInt(formData.monthTerm) || 36;
    const titleRegFee = parseFloat(formData.titleRegistrationFee) || 0;
    const salesTaxRate = 0.13;

    if (price <= 0) {
      alert('Please enter a valid vehicle price.');
      return;
    }

    // MSRP = price (+ tax if selected)
    const msrp = formData.includeSalesTax ? price * (1 + salesTaxRate) : price;

    // Principal includes title/registration fees, minus down payment and trade
    const principal = Math.max(0, msrp + titleRegFee - downPayment - trade);

    let paymentsPerYear = 12;
    let totalPayments = months;

    switch (formData.paymentFrequency) {
      case 'weekly':
        paymentsPerYear = 52;
        totalPayments = Math.round((months / 12) * 52);
        break;
      case 'bi-weekly':
        paymentsPerYear = 26;
        totalPayments = Math.round((months / 12) * 26);
        break;
      case 'monthly':
      default:
        paymentsPerYear = 12;
        totalPayments = months;
        break;
    }

    let payment = 0;
    if (principal <= 0) {
      payment = 0;
    } else if (interestRate === 0) {
      payment = principal / totalPayments;
    } else {
      const periodRate = interestRate / 100 / paymentsPerYear;
      const compoundFactor = Math.pow(1 + periodRate, totalPayments);
      payment = principal * (periodRate * compoundFactor) / (compoundFactor - 1);
    }

    const totalPaid = payment * totalPayments;
    const costOfBorrowing = Math.max(0, totalPaid - principal);
    // Total obligation = all payments + down payment + trade + title/reg fee
    const totalObligation = totalPaid + downPayment + trade + titleRegFee;

    setResults({
      estimatedPayment: payment,
      msrp,
      costOfBorrowing,
      totalObligation
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value || 0);
  };

  return (
    <div className="min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-8 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#ebeeed' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* Left Column - Calculator */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 lg:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
                Car Loan Calculator
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                Estimate your car loan payment with our easy to use car loan calculator
              </p>

              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
                  </svg>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Payment Calculator</h2>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-100 rounded-md transition-all duration-200"
                >
                  <span>Reset</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-5 sm:space-y-6">

                {/* Row 1 - Payment Frequency & Vehicle Price */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Frequency</label>
                    <div className="relative">
                      <select
                        name="paymentFrequency"
                        value={formData.paymentFrequency}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2.5 pr-10 border border-gray-300 rounded-md text-sm sm:text-base bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="weekly">Weekly</option>
                        <option value="bi-weekly">Bi-Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                      <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Price</label>
                    <div className="relative">
                      <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input
                        type="number"
                        name="vehiclePrice"
                        value={formData.vehiclePrice}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2 - Down Payment & Trade */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Down Payment</label>
                    <div className="relative">
                      <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input
                        type="number"
                        name="downPayment"
                        value={formData.downPayment}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Trade</label>
                    <div className="relative">
                      <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input
                        type="number"
                        name="yourTrade"
                        value={formData.yourTrade}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3 - Month Term & Interest Rate */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Month Term</label>
                    <div className="relative">
                      <select
                        name="monthTerm"
                        value={formData.monthTerm}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2.5 pr-10 border border-gray-300 rounded-md text-sm sm:text-base bg-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="12">12 Months</option>
                        <option value="24">24 Months</option>
                        <option value="36">36 Months</option>
                        <option value="48">48 Months</option>
                        <option value="60">60 Months</option>
                        <option value="72">72 Months</option>
                        <option value="84">84 Months</option>
                      </select>
                      <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Interest Rate</label>
                    <div className="relative">
                      <input
                        type="number"
                        name="interestRate"
                        value={formData.interestRate}
                        onChange={handleInputChange}
                        placeholder="0"
                        step="0.1"
                        className="w-full pl-3 sm:pl-4 pr-8 sm:pr-10 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      />
                      <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">%</span>
                    </div>
                  </div>
                </div>

                {/* Row 4 - Title, Registration Fee & Start Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title, Registration Fee &amp; Others</label>
                    <div className="relative">
                      <span className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input
                        type="number"
                        name="titleRegistrationFee"
                        value={formData.titleRegistrationFee}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2.5 border border-gray-300 rounded-md text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-blue-600"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 5 - Result: Estimated Payment & Cost of Borrowing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Estimated Payment</label>
                    <div className="px-3 sm:px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-md text-sm sm:text-base font-semibold text-gray-900">
                      {formatCurrency(results.estimatedPayment)}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cost Of Borrowing</label>
                    <div className="px-3 sm:px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-md text-sm sm:text-base font-semibold text-gray-900">
                      {formatCurrency(results.costOfBorrowing)}
                    </div>
                  </div>
                </div>

                {/* Row 6 - Result: MSRP & Total Obligation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">MSRP</label>
                    <div className="px-3 sm:px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-md text-sm sm:text-base font-semibold text-gray-900">
                      {formatCurrency(results.msrp)}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Total Obligation</label>
                    <div className="px-3 sm:px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-md text-sm sm:text-base font-semibold text-gray-900">
                      {formatCurrency(results.totalObligation)}
                    </div>
                  </div>
                </div>

                {/* Include Sales Tax */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="includeSalesTax"
                    name="includeSalesTax"
                    checked={formData.includeSalesTax}
                    onChange={handleInputChange}
                    className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-300 rounded cursor-pointer focus:ring-2 focus:ring-red-500 accent-red-600"
                  />
                  <label htmlFor="includeSalesTax" className="ml-2 sm:ml-3 text-sm sm:text-base text-gray-700 cursor-pointer select-none">
                    Include sales tax (13% HST)
                  </label>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={calculateLoan}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 sm:py-3.5 px-6 rounded-md transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                  CALCULATE PAYMENT
                </button>

              </div>
            </div>
          </div>

          {/* Right Column - Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 lg:p-8 lg:sticky lg:top-40">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>

              <div className="mb-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Phone:</div>
                    <a href="tel:905-874-9494" className="text-gray-700 hover:text-red-600 transition-colors text-sm sm:text-base">905-874-9494</a>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Address:</div>
                    <p className="text-gray-700 text-sm sm:text-base">22 Bramsteele Rd, Brampton, Ontario, L6W 1B3</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">Business Hours</div>
                    <div className="space-y-2 text-sm sm:text-base">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Monday–Friday</span>
                        <span className="text-gray-900 font-medium">9:30 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Saturday</span>
                        <span className="text-gray-900 font-medium">9:30 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Sunday</span>
                        <span className="text-gray-900 font-medium">11:00 AM – 5:30 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-black text-white font-semibold py-2.5 sm:py-3 px-4 rounded-md hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg text-sm sm:text-base">
                Get Directions
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Calculator;