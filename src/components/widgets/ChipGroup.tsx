// components/ui/ChipGroup.tsx
import React from "react";
import { Chip } from "./Chip";
import { TextInput } from "./TextInput";

interface ChipGroupProps {
  label?: string;
  items: string[];
  selected: string | string[];
  onSelect: (value: string) => void;
  otherName?: string;
  otherValue?: string;
  onOtherChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  chipClassName?: string;
  direction?: "row" | "column";
  allowOther?: boolean;
}

export const ChipGroup: React.FC<ChipGroupProps> = ({
  label,
  items,
  selected,
  onSelect,
  otherName,
  otherValue,
  onOtherChange,
  placeholder = "Others",
  className = "",
  chipClassName = "",
  direction = "row",
  allowOther = false,
}) => {
  const isSelected = (item: string) => {
    if (Array.isArray(selected)) {
      return selected.includes(item);
    }
    return selected === item;
  };

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-slate-700 text-lg font-normal mb-4">
          {label}
        </label>
      )}
      
      <div
        className={`flex flex-wrap gap-3 mb-2 ${
          direction === "column" ? "flex-col" : ""
        }`}
      >
        {items.map((item) => (
          <Chip
            key={item}
            value={item}
            selected={isSelected(item)}
            onClick={onSelect}
            className={chipClassName}
          >
            {item}
          </Chip>
        ))}
      </div>

      {allowOther && otherName && onOtherChange && (
        <TextInput
          type="text"
          name={otherName}
          value={otherValue || ""}
          onChange={onOtherChange}
          placeholder={placeholder}
          className="mt-2"
        />
      )}
    </div>
  );
};