import React from "react";
import { Chip } from "./Chip";
import { TextInput } from "./TextInput";

interface Props {
  label: string;
  items: string[];
  selected: string | string[];
  onToggle: (value: string) => void;
  otherName?: string;
  otherValue?: string;
  onOtherChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  isMulti?: boolean;
}

export const ChipGroup: React.FC<Props> = ({
  label,
  items,
  selected,
  onToggle,
  otherName,
  otherValue,
  onOtherChange,
  placeholder = "Others",
  isMulti = false,
}) => {
  const isSelected = (item: string) =>
    isMulti ? (selected as string[]).includes(item) : selected === item;

  return (
    <div className="mb-4">
      <label className="block text-slate-700 text-lg font-normal mb-4">
        {label}
      </label>
      <div className="flex flex-wrap gap-4 mb-2">
        {items.map((item) => (
          <Chip
            key={item}
            group={item}
            selected={isSelected(item)}
            onSelect={() => onToggle(item)}
          />
        ))}
      </div>

      {otherName && onOtherChange && (
        <>
          <label className="block text-slate-700 text-lg font-normal mb-2">
            {placeholder}
          </label>
          <TextInput
            type="text"
            name={otherName}
            value={otherValue}
            onChange={onOtherChange}
            placeholder={placeholder}
          />
        </>
      )}
    </div>
  );
};
