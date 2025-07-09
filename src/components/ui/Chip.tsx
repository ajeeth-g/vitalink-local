import React from "react";

interface ChipProps {
  group: string;
  selected: boolean;
  onSelect: (group: string) => void;
}

export const Chip: React.FC<ChipProps> = ({ group, selected, onSelect }) => {
  return (
    <button
      type="button"
      className={`px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9]  hover:cursor-pointer transition ${
        selected ? "bg-[#BFD4E9]" : ""
      }`}
      onClick={() => onSelect(group)}
    >
      {group}
    </button>
  );
};
