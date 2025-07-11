import { useState } from "react";

type Item = {
  name: string;
  icon: React.ReactNode; // Since it can be an <img> or any JSX
};

interface DropdownProps {
  items: Item[];
}

export default function CountryDropdown({ items }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Item>(items[0]);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-48 px-4 py-2 border-2 border-[#A9C7DD] rounded-xl shadow hover:cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">{selected.icon}</span>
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

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 border-2 border-[#A9C7DD] bg-white rounded-xl shadow-lg z-50 py-2">
          {items.map((item) => (
            <div
              key={item.name}
              onClick={() => {
                setSelected(item);
                setIsOpen(false);
              }}
              className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer gap-2"
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
