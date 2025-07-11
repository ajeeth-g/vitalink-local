// components/ui/MedicalInfoItem.tsx
import React from "react";

interface MedicalInfoItemProps {
  icon: string;
  label: string;
  value: string;
}

export const MedicalInfoItem = ({ icon, label, value }: MedicalInfoItemProps) => (
  <div className="flex flex-col gap-4">
    <div className="flex items-center gap-3">
      <img src={icon} alt="" className="w-6 h-6" />
      <span className="text-sm">{label}</span>
    </div>
    <button
      type="button"
      className="px-4 py-1 rounded-full text-sm border border-[#BFD4E9] bg-[#BFD4E9] text-[#14235C] w-fit"
    >
      {value}
    </button>
  </div>
);