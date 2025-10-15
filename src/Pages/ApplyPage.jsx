import React, { useState } from "react";
import {
  FaUser,
  FaMobileAlt,
  FaRupeeSign,
} from "react-icons/fa";

const LoanApplyForm = () => {
  const [formData, setFormData] = useState({
    surname: "Mr.",
    fullName: "",
    state: "",
    mobile: "",
    loanType: "",
    loanAmount: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Application submitted successfully!");
  };

  return (
    <div className="flex items-start justify-center min-h-screen px-4 py-8 bg-gradient-to-r to-white">
      <div className="w-full max-w-6xl p-4 md:p-10 lg:p-12">
        <h2 className="mb-10 font-serif text-3xl font-bold text-center md:text-4xl">
          Apply For Reliance Finance
        </h2>

        <form
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          onSubmit={handleSubmit}
        >
          {/* Surname */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Surname <span className="text-blue-600">*</span>
            </label>
            <select
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              className="w-full px-4 py-2 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option>Mr.</option>
              <option>Mrs.</option>
              <option>Ms.</option>
            </select>
          </div>

          {/* Full Name */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Full Name <span className="text-blue-600">*</span>
            </label>
            <FaUser className="absolute text-blue-500 top-9 left-3" />
            <input
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full py-2 pl-10 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* State */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              State <span className="text-blue-600">*</span>
            </label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="w-full px-4 py-2 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select State</option>
              <option>Andhra Pradesh</option>
              <option>Odisha</option>
              <option>Maharashtra</option>
              <option>Uttar Pradesh</option>
              <option>West Bengal</option>
              <option>Tamil Nadu</option>
              <option>Karnataka</option>
              <option>Kerala</option>
              <option>Gujarat</option>
              <option>Bihar</option>
              <option>Punjab</option>
              <option>Delhi</option>
              <option>Telangana</option>
              <option>Rajasthan</option>
              <option>Assam</option>
              <option>Chhattisgarh</option>
              <option>Goa</option>
              <option>Jharkhand</option>
              <option>Haryana</option>
              <option>Others</option>
            </select>
          </div>

        

          {/* Mobile */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Mobile Number <span className="text-blue-600">*</span>
            </label>
            <FaMobileAlt className="absolute text-blue-500 top-9 left-3" />
            <input
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="+91 9876543210"
              className="w-full py-2 pl-10 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          
          {/* Loan Type */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Loan Type <span className="text-blue-600">*</span>
            </label>
            <select
              name="loanType"
              value={formData.loanType}
              onChange={handleChange}
              className="w-full px-4 py-2 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Loan Type</option>
              <option>Salary Loan</option>
              <option>Business Loan</option>
              <option>Mudra Loan</option>
              <option>Home Loan</option>
              <option>Tarun Loan</option>
              <option>Shishu Loan</option>
              <option>Personal Loan</option>
              <option>Education Loan</option>
              <option>Medical Loan</option>
              <option>Car Loan</option>
            </select>
          </div>

          {/* Loan Amount */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Loan Amount <span className="text-blue-600">*</span>
            </label>
            <FaRupeeSign className="absolute text-blue-500 top-9 left-3" />
            <input
              name="loanAmount"
              type="text"
              value={formData.loanAmount}
              onChange={handleChange}
              placeholder="Required Amount"
              className="w-full py-2 pl-10 text-sm transition border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-8 md:col-span-2">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-8 py-3 text-sm font-bold text-white transition bg-blue-700 rounded-md hover:bg-blue-800 focus:ring-4 focus:ring-blue-300"
            >
              Submit Application →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoanApplyForm;
