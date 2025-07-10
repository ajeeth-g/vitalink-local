import { useState } from "react";

const countries = [
  { name: "Senegal", flag: "🇸🇳" },
  { name: "Ivory Coast", flag: "🇨🇮" },
  { name: "Mali", flag: "🇲🇱" },
  { name: "Guinea-Bissau", flag: "🇬🇼" },
  { name: "Liberia", flag: "🇱🇷" },
  { name: "Sierra Leone", flag: "🇸🇱" },
  { name: "Gambia", flag: "🇬🇲" },
];

export default function CountryDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(countries[0]);

  return (
    <div className="relative inline-block text-left">
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-48 px-4 py-2  border-2 border-[#A9C7DD] rounded-xl shadow hover:cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">{selected.flag}</span>
          {selected.name}
        </span>
        <svg className="w-6 h-6 ml-2" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.584l3.71-4.354a.75.75 0 111.14.976l-4.25 5a.75.75 0 01-1.14 0l-4.25-5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 border-2 border-[#A9C7DD] bg-white rounded-xl shadow-lg z-50 py-2">
          {countries.map((country) => (
            <div
              key={country.name}
              onClick={() => {
                setSelected(country);
                setIsOpen(false);
              }}
              className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer gap-2"
            >
              <span className="text-lg">{country.flag}</span>
              <span>{country.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
