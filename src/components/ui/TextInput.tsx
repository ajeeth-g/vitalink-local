import React from "react";

interface TextInputProps {
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  icon?: React.ReactNode; // Optional icon
}

export const TextInput: React.FC<TextInputProps> = ({
  name,
  value,
  onChange,
  placeholder = "",
  type = "text",
  className = "",
  icon,
}) => {
  return (
    <div className={`relative w-full`}>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full p-2.5 pr-10 rounded-md border border-[#BFD4E9] focus:outline-none focus:ring-2 focus:ring-[#BFD4E9] bg-white shadow-sm ${className}`}
        placeholder={placeholder}
      />
      {icon && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
    </div>
  );
};
