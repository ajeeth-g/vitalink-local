// components/ui/Chip.tsx
import React from "react";

interface ChipProps {
  value: string;
  selected: boolean;
  onClick: (value: string) => void;
  className?: string;
  children?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({ 
  value, 
  selected, 
  onClick, 
  className = "",
  children 
}) => {
  return (
    <button
      type="button"
      className={`px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9] transition hover:cursor-pointer ${
        selected 
          ? "bg-[#BFD4E9] text-[#14235C]" 
          : "bg-transparent text-slate-700 hover:bg-[#BFD4E9]/30"
      } ${className}`}
      onClick={() => onClick(value)}
    >
      {children || value}
    </button>
  );
};