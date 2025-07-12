import React, { forwardRef } from "react";


interface TextInputProps {
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: "text" | "password" | "email" | "tel" | "date" | "number" | "search";
  className?: string;
  containerClassName?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  label?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      name,
      value,
      onChange,
      placeholder = "",
      type = "text",
      className = "",
      containerClassName = "",
      icon,
      iconPosition = "right",
      label,
      error,
      disabled = false,
      required = false,
      autoComplete = "off",
      onBlur,
    },
    ref
  ) => {
    const hasIcon = !!icon;
    const iconPadding = hasIcon
      ? iconPosition === "left"
        ? "pl-10 pr-3"
        : "pr-10 pl-3"
      : "px-3";

    return (
      <div className={`w-full ${containerClassName}`}>
        {label && (
          <label 
            htmlFor={name} 
            className="block text-lg font-normal text-slate-700 mb-1"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {icon && iconPosition === "left" && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            type={type}
            name={name}
            id={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            autoComplete={autoComplete}
            className={`w-full py-2.5 ${iconPadding} rounded-md border ${
              error ? "border-red-500" : "border-[#BFD4E9]"
            } focus:outline-none focus:ring-2 focus:ring-[#BFD4E9] bg-white shadow-sm transition duration-150 ${
              disabled ? "bg-gray-100 cursor-not-allowed" : ""
            } ${className}`}
          />
          
          {icon && iconPosition === "right" && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
        </div>
        
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
