import { useState } from "react";

type Item = {
  name: string;
  icon: React.ReactNode;
};

interface DropdownProps {
  items: Item[];
}

export default function CustomDropdown({ items }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<Item>(items[0]);

  return (
    <div className="relative inline-block text-left bg-white">
      <button
        type="button"
        onMouseDown={(e) => {
          e.preventDefault(); // Prevent focus loss
          setIsOpen(!isOpen);
        }}
        className="flex items-center justify-between w-fit px-4 py-2 border border-[#BFD4E9] rounded-md shadow hover:cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="w-6 h-6 flex items-center justify-center">
            {selected.icon}
          </span>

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
        <div className="absolute mt-2 w-52 max-w-[9vw] border-2 border-[#A9C7DD] bg-white rounded-xl shadow-lg z-50 py-2 left-1/2 transform -translate-x-1/2 sm:left-0 sm:translate-x-0">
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
