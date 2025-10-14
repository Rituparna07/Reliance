// src/Pages/ApplyNow.jsx
import React from "react";

export default function ApplyNow() {
  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50">
      <h1 className="text-4xl font-bold text-center text-[#101233] mb-12">
        APPLY NOW
      </h1>

      <form className="grid max-w-6xl grid-cols-1 gap-6 mx-auto md:grid-cols-2">
        {/* Row 1 */}
        <input
          type="text"
          placeholder="Enter Full Name"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Enter Mobile Number"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />

        {/* Row 2 */}
        <input
          type="text"
          placeholder="Enter Whatsapp Mobile No."
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />

        {/* Row 3 */}
        <input
          type="text"
          placeholder="Enter Aadhar No."
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Enter PAN No."
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />

        {/* Row 4 */}
        <select className="w-full px-4 py-4 text-gray-500 border border-gray-400 focus:outline-none">
          <option>--Select State--</option>
          <option>Andhra Pradesh</option>
          <option>Arunachal Pradesh</option>
          <option>Assam</option>
          <option>Bihar</option>
          <option>Chhattisgarh</option>
          <option>Delhi</option>
          <option>Goa</option>
          <option>Gujarat</option>
          <option>Haryana</option>
          <option>Himachal Pradesh</option>
          <option>Jharkhand</option>
          <option>Karnataka</option>
          <option>Kerala</option>
          <option>Madhya Pradesh</option>
          <option>Maharashtra</option>
          <option>Odisha</option>
          <option>Punjab</option>
          <option>Rajasthan</option>
          <option>Tamil Nadu</option>
          <option>Telangana</option>
          <option>Uttar Pradesh</option>
          <option>Uttarakhand</option>
          <option>West Bengal</option>
        </select>

        <input
          type="text"
          placeholder="Enter Address"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />

        {/* Row 5 */}
        <input
          type="text"
          placeholder="Enter Pincode"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <select className="w-full px-4 py-4 text-gray-500 border border-gray-400 focus:outline-none">
          <option>Loan Option</option>
          <option>Personal Loan</option>
          <option>Business Loan</option>
          <option>Education Loan</option>
          <option>Home Loan</option>
        </select>

        {/* Row 6 */}
        <select className="w-full px-4 py-4 text-gray-500 border border-gray-400 focus:outline-none">
          <option>5 Years</option>
          <option>3 Years</option>
          <option>10 Years</option>
        </select>

        <select className="w-full px-4 py-4 text-gray-500 border border-gray-400 focus:outline-none">
          <option>100000 (1 Lakh)</option>
          <option>200000 (2 Lakh)</option>
          <option>500000 (5 Lakh)</option>
        </select>

        {/* Row 7 */}
        <input
          type="text"
          placeholder="Enter Account No."
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Enter Bank Name"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />

        {/* Row 8 */}
        <input
          type="text"
          placeholder="Enter IFSC"
          className="w-full px-4 py-4 border border-gray-400 focus:outline-none"
        />
        <div className="flex items-center space-x-2 md:col-span-2">
          <input type="checkbox" className="w-4 h-4" />
          <p className="text-sm text-gray-700">
            I have read and agree to Ciel's{" "}
            <span className="text-orange-500">Privacy Policy</span> and{" "}
            <span className="text-orange-500">Terms & Conditions</span>.
          </p>
        </div>

        {/* Submit Button */}
        <div className="mt-6 text-center md:col-span-2">
          <button
            type="submit"
            className="px-10 py-4 text-lg font-semibold text-white transition bg-orange-500 hover:bg-orange-600"
          >
            Send Your Message
          </button>
        </div>
      </form>
    </div>
  );
}
