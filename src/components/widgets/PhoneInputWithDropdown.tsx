import React, { useState } from "react";

const PhoneInputWithDropdown = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({
    code: "+224",
    name: "Guinea",
  });

  const countryCodes = [
    { code: "+224", name: "Guinea" },
    { code: "+221", name: "Senegal" },
    { code: "+225", name: "Ivory Coast" },
    { code: "+223", name: "Mali" },
    { code: "+245", name: "Guinea-Bissau" },
    { code: "+231", name: "Liberia" },
    { code: "+232", name: "Sierra Leone" },
    { code: "+220", name: "Gambia" },
  ];

  const handleCountrySelect = (country: { code: string; name: string }) => {
    setSelectedCountry(country);
    setShowDropdown(false);
  };

  return (
    <div className="mb-6">
      <div className="flex">
        <div className="relative">
          <button
            type="button"
            className="inline-flex items-center justify-between px-4 py-2 rounded-l-lg border border-r-0 border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-32"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <span>{selectedCountry.code}</span>
            <svg
              className={`ml-2 w-4 h-4 transition-transform ${
                showDropdown ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>

          {showDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {countryCodes.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700 ${
                    selectedCountry.code === country.code
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700"
                  }`}
                  onClick={() => handleCountrySelect(country)}
                >
                  {country.code} {country.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <input
          type="tel"
          placeholder="xxxx xxx-xxx"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>
  );
};

export default PhoneInputWithDropdown;
