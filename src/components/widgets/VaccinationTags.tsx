// components/ui/VaccinationTags.tsx
import React from "react";

interface VaccinationTagsProps {
  vaccines: string[];
}

export const VaccinationTags = ({ vaccines }: VaccinationTagsProps) => (
  <div className="flex flex-wrap gap-2">
    {vaccines.map((vax) => (
      <span
        key={vax}
        className="px-3 py-1 rounded-full text-sm border border-[#BFD4E9] bg-[#BFD4E9] text-[#14235C]"
      >
        {vax}
      </span>
    ))}
  </div>
);