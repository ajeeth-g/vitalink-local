// components/ui/InfoCardItem.tsx
import React from "react";

interface InfoCardItemProps {
  icon: string;
  label: string;
  value?: string | React.ReactNode;
  action?: React.ReactNode;
}

export const InfoCardItem = ({
  icon,
  label,
  value,
  action,
}: InfoCardItemProps) => (
  <div className="flex items-center gap-2">
    <img src={icon} alt={label} className="w-6 h-6" />
    <span>{label}</span>
    {value && <span className="ml-2">{value}</span>}
    {action}
  </div>
);